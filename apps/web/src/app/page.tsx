"use client";

import Link from "next/link";
import { Button, Center, Container, Text, Title } from "@mantine/core";

export default function HomePage() {
  return (
    <Container>
      <Center style={{ height: "100vh" }}>
        <div>
          <Title order={1}>GrowthOps</Title>
          <Text size="xl" my="md">
            Your AI-powered CEO dashboard to align on growth targets, track KPIs,
            and plan strategically.
          </Text>
          <Link href="/dashboard" passHref>
            <Button size="lg" component="a">
              Get Started
            </Button>
          </Link>
        </div>
      </Center>
    </Container>
  );
}
