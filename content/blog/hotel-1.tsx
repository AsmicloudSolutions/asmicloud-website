import { H2, H3, P, UL, Callout, Code, Table } from "@/components/blog/prose";
import { HotelHierarchy, HotelCrossSection } from "@/components/blog/diagrams";

export default function Post() {
  return (
    <>
      <P>AWS networking is easier to learn once you stop looking at CIDR blocks and start picturing a building. In this series we use an imaginary hotel chain, Grand Meridian Hotels, to explain how an AWS Organization, its accounts, VPCs, subnets and route tables fit together.</P>
      <P>This first part covers the structure. Part two covers private floors, NAT gateways, Lambda, Route 53 and S3.</P>

      <H2>The map from AWS to the hotel</H2>
      <Table head={["AWS concept", "Hotel equivalent", "Why it matches"]} rows={[
        ["AWS Organization", "Hotel chain headquarters", "One owner, one billing relationship, and the place where chain-wide rules are made."],
        ["Organizational unit (OU)", "Regional division", "A way to group cities so the same rules apply to all of them."],
        ["Service control policy (SCP)", "Chain-wide house rules", "A city manager cannot break them, whatever permissions they hold locally."],
        ["AWS account", "A city", "Its own budget, its own staff and its own blast radius. A fire in one city does not close the others."],
        ["VPC", "A hotel building", "Your own private plot, with a numbering plan (the CIDR block) for every room."],
        ["Availability Zone (AZ)", "A tower in a separate location", "If tower A loses power, tower B keeps running."],
        ["Subnet", "A floor", "A floor belongs to exactly one tower. It cannot span two."],
        ["Route table", "The lift panel", "It decides where a lift can take you. No button, no trip."],
        ["Internet gateway", "The main entrance", "The only door to the street."],
        ["Security group", "A room key card", "Follows the guest, remembers who walked in, and lets them walk back out."],
        ["Network ACL", "A floor checkpoint", "Checks every person in each direction, with no memory of who came in."],
        ["Transit gateway / VPC peering", "Skybridge / private corridor", "Links hotels in the chain without going out onto the street."],
      ]} />

      <H2>The hierarchy at a glance</H2>
      <HotelHierarchy />
      <P>Start at the top. The Organization owns everything and applies SCPs, the house rules. OUs group accounts, and each city is an account. Inside one city account you build a hotel, the VPC, and divide it into floors, the subnets.</P>
      <Callout title="Why one account per city?">
        <P>An account is the strongest isolation boundary AWS gives you. Separate accounts for production, staging, shared networking and security keep an incident, a runaway bill or a misconfigured permission contained to one city.</P>
      </Callout>

      <H2>One city, one hotel: the numbering plan</H2>
      <P>Before building, decide the room numbering. A VPC CIDR block is the address range for the entire hotel. A /16 gives about 65,000 addresses. Each floor gets a slice of it.</P>
      <Table head={["Floor (subnet)", "Tower (AZ)", "CIDR", "Purpose"]} rows={[
        ["Public floor", "A", "10.10.0.0/24", "Load balancers, NAT gateway"],
        ["Public floor", "B", "10.10.1.0/24", "Load balancers, NAT gateway"],
        ["Private floor (staff)", "A", "10.10.10.0/24", "Application servers"],
        ["Private floor (staff)", "B", "10.10.11.0/24", "Application servers"],
        ["Privileged floor (VIP)", "A", "10.10.20.0/24", "Databases"],
        ["Privileged floor (VIP)", "B", "10.10.21.0/24", "Databases"],
      ]} />
      <HotelCrossSection />

      <H2>Lifts are route tables</H2>
      <P>A route table is a short list of destinations and where to send traffic for each. Three route tables cover the hotel above.</P>
      <Table head={["Route table (lift)", "Destination", "Target", "Meaning"]} rows={[
        ["Public floors", "10.10.0.0/16", "local", "Reach any floor in this hotel"],
        ["", "0.0.0.0/0", "Internet gateway", "Everything else goes out of the main entrance"],
        ["Private floors", "10.10.0.0/16", "local", "Reach any floor in this hotel"],
        ["", "0.0.0.0/0", "NAT gateway", "Outbound only, through the concierge"],
        ["Privileged floors", "10.10.0.0/16", "local", "Reach other floors, and nothing else"],
      ]} />
      <P>Two points surprise people. First, the <strong>local</strong> route is in every route table and cannot be removed. Every floor can in principle reach every other floor, which is why <strong>a route is not permission</strong>. Security groups and network ACLs decide who may actually step out of the lift.</P>
      <P>Second, there is no "public" checkbox on a subnet. A subnet is public only because its route table sends 0.0.0.0/0 to an internet gateway. Remove that route and the floor is private.</P>

      <H2>Building the public floor in Terraform</H2>
      <Code title="Terraform: VPC, a public subnet and its route" code={`resource "aws_vpc" "hotel" {
  cidr_block           = "10.10.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true
}

resource "aws_internet_gateway" "entrance" {
  vpc_id = aws_vpc.hotel.id
}

resource "aws_subnet" "public_a" {
  vpc_id            = aws_vpc.hotel.id
  cidr_block        = "10.10.0.0/24"
  availability_zone = "ap-south-1a"
}

resource "aws_route_table" "public" {
  vpc_id = aws_vpc.hotel.id
}

resource "aws_route" "to_street" {
  route_table_id         = aws_route_table.public.id
  destination_cidr_block = "0.0.0.0/0"
  gateway_id             = aws_internet_gateway.entrance.id
}

resource "aws_route_table_association" "public_a" {
  subnet_id      = aws_subnet.public_a.id
  route_table_id = aws_route_table.public.id
}`} />
      <P>Private and privileged floors follow the same pattern, with a different route table and no route to the internet gateway.</P>

      <H2>Common mistakes</H2>
      <UL items={[
        <><strong>Overlapping CIDRs.</strong> If two hotels use the same room numbers you cannot connect them with peering or a transit gateway. Plan address space across all accounts, ideally with AWS IPAM, before you build.</>,
        <><strong>One tower only.</strong> A single AZ is a single point of failure. Spread floors across at least two towers.</>,
        <><strong>One NAT gateway for everything.</strong> It saves money but if its tower fails, every private floor loses outbound access. One NAT per tower is the resilient choice.</>,
        <><strong>Everything in one account.</strong> It is faster to start, and painful to untangle later.</>,
        <><strong>Mixing up routes and permissions.</strong> Locking down a floor means removing routes and tightening security groups, not only one of them.</>,
      ]} />

      <H2>What comes next</H2>
      <P>In part two we move into the privileged floors. We add the NAT gateway, a Lambda function, Route 53 and S3, and show how staff reach what they need without ever opening a door to the street.</P>
    </>
  );
}
