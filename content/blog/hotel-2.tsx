import { H2, P, UL, Callout, Code, Table } from "@/components/blog/prose";
import { HotelServices } from "@/components/blog/diagrams";

export default function Post() {
  return (
    <>
      <P>In part one we built the hotel: a VPC with towers, floors and lifts. Now we look at the privileged floors. Our imaginary Grand Meridian has celebrity guests who must never be reachable from the street, and only authorised staff can enter their floor. That is a private subnet.</P>
      <HotelServices />

      <H2>Private subnets: the celebrity floors</H2>
      <P>A private subnet has no route to an internet gateway. Nobody from the street can walk up to it, and even a mistaken security group rule cannot expose it directly, because there is no path in. Databases, internal services and anything holding guest data belong here.</P>
      <P>Entry is limited twice. The route table has no door to the street, and the security group on the database allows connections only from the application tier's security group. That is the staff badge list.</P>

      <H2>NAT gateway: the concierge</H2>
      <P>Staff on a private floor sometimes need the outside world: operating system updates, a payment provider's API, a package registry. The NAT gateway is the concierge in the lobby. Staff ask the concierge to make the call, the concierge places it on the hotel's own number, and the reply comes back to the staff member. The outside party never learns who asked, and cannot ring the staff member directly.</P>
      <UL items={[
        <>The NAT gateway sits in a <strong>public</strong> subnet and has an Elastic IP.</>,
        <>Private route tables send 0.0.0.0/0 to the NAT gateway.</>,
        <>It allows <strong>outbound-initiated</strong> connections only. Inbound connections from the internet cannot start.</>,
        <>Deploy one per AZ if you want outbound access to survive the loss of a tower.</>,
      ]} />
      <Callout title="Watch the bill">
        <P>NAT gateways charge by the hour and for every gigabyte processed. A busy private floor pulling large files from S3 through NAT can become one of the largest lines on the bill. The fix is the next section.</P>
      </Callout>

      <H2>S3 and VPC endpoints: the private service lift</H2>
      <P>S3 buckets are the hotel's storage rooms. They are not inside the building. By default, staff would walk out through the concierge to reach them. A <strong>gateway endpoint</strong> is a private service lift straight from your floor to the storage rooms. Traffic stays on the AWS network, does not use NAT, and the gateway endpoint for S3 has no hourly charge.</P>
      <Code title="Terraform: S3 gateway endpoint attached to the private route table" code={`resource "aws_vpc_endpoint" "s3" {
  vpc_id            = aws_vpc.hotel.id
  service_name      = "com.amazonaws.ap-south-1.s3"
  vpc_endpoint_type = "Gateway"
  route_table_ids   = [aws_route_table.private.id]
}`} />
      <P>You can then require that sensitive buckets are reached only through that endpoint. This policy denies any request that did not come through it:</P>
      <Code title="S3 bucket policy: allow access only through the VPC endpoint" code={`{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "DenyOutsideVpce",
    "Effect": "Deny",
    "Principal": "*",
    "Action": "s3:*",
    "Resource": [
      "arn:aws:s3:::grandmeridian-guest-records",
      "arn:aws:s3:::grandmeridian-guest-records/*"
    ],
    "Condition": {
      "StringNotEquals": { "aws:SourceVpce": "vpce-0abc123example" }
    }
  }]
}`} />
      <Callout title="Test before you apply">
        <P>This policy also blocks the console, your CI pipeline and administrators who are outside the VPC. Add explicit exceptions for the roles that need them, and test on a non-production bucket first.</P>
      </Callout>
      <P>Other AWS services, such as Secrets Manager or ECR, use <strong>interface endpoints</strong> (PrivateLink). They are the internal intercom lines: an elastic network interface in your subnet, with an hourly charge, that gives a private address to the service.</P>

      <H2>Lambda: on-call staff</H2>
      <P>A Lambda function is on-call staff. They are not on the payroll all day, they arrive when called, do one job and leave. By default Lambda runs outside your VPC, in AWS-managed networking, and can reach the internet but not your private floors.</P>
      <P>To let a function reach the database on the privileged floor, attach it to the VPC by giving it subnets and a security group. Lambda then creates network interfaces in those subnets.</P>
      <Code title="Terraform: Lambda attached to the private floors" code={`resource "aws_lambda_function" "checkin" {
  function_name = "guest-checkin"
  role          = aws_iam_role.lambda.arn
  runtime       = "python3.12"
  handler       = "app.handler"
  filename      = "build/checkin.zip"

  vpc_config {
    subnet_ids         = [aws_subnet.private_a.id, aws_subnet.private_b.id]
    security_group_ids = [aws_security_group.lambda.id]
  }
}`} />
      <P>Once inside the VPC, the function follows the same rules as any other private resource. It cannot reach the internet or AWS APIs unless there is a NAT gateway or an endpoint for them. This is the most common surprise: a Lambda that worked yesterday times out after being attached to the VPC. Add an endpoint or a NAT route.</P>

      <H2>Route 53: the hotel directory</H2>
      <P>Route 53 is the directory in reception. It turns names into addresses. You usually use two kinds of zone:</P>
      <UL items={[
        <><strong>Public hosted zone:</strong> names guests can look up, for example www.grandmeridian.example pointing at the load balancer.</>,
        <><strong>Private hosted zone:</strong> names that resolve only inside associated VPCs, for example db.internal.grandmeridian.example pointing at the database. Staff can find the safe, the street cannot.</>,
      ]} />
      <P>Private zones need DNS support and DNS hostnames enabled on the VPC, which the Terraform in part one already does. To share names between hotels or with an on-premises network, add Route 53 Resolver endpoints.</P>

      <H2>Who can go where</H2>
      <Table head={["From", "To", "Path", "Allowed?"]} rows={[
        ["Guest on the internet", "Load balancer (public floor)", "Internet gateway", "Yes, on the ports you open"],
        ["Guest on the internet", "App servers (private floor)", "None", "No, there is no route in"],
        ["Guest on the internet", "Database (VIP floor)", "None", "No, there is no route in"],
        ["App servers", "Database", "Local route + security group", "Yes, only from the app tier's group"],
        ["App servers", "Internet", "NAT gateway", "Outbound only"],
        ["App servers or Lambda", "S3", "Gateway endpoint", "Yes, if IAM and the bucket policy allow"],
        ["Anyone outside the VPC", "Bucket behind the endpoint policy", "Internet", "No, denied by the bucket policy"],
      ]} />

      <H2>A checklist for your own hotel</H2>
      <UL items={[
        "Put databases and internal services in subnets with no internet route.",
        "Allow database access only from the application tier's security group.",
        "Use one NAT gateway per AZ, and add an S3 gateway endpoint to cut NAT data charges.",
        "Attach Lambda to the VPC only when it needs private resources, and give it endpoints or a NAT route.",
        "Use private hosted zones for internal names instead of hard-coded IP addresses.",
        "Restrict sensitive buckets to your VPC endpoint, and test the policy before applying it.",
      ]} />
    </>
  );
}
