import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/auth";
import { LoggedHeader } from "../../components/LoggedHeader";
import {
  Badge,
  Box,
  Button,
  Card,
  Group,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";

interface ClassItem {
  ClassID: string;
  ClassName: string;
  Organization: string;
  StudentCount: number;
  MaxTeamSize: number;
  MatchingStatus: string;
}

// TODO: replace with GetUser API response
const coordinatorClasses: ClassItem[] = [
  {
    ClassID: "c1",
    ClassName: "CPSC 210 - Software Construction",
    Organization: "UBC",
    StudentCount: 120,
    MaxTeamSize: 4,
    MatchingStatus: "questions",
  },
  {
    ClassID: "c2",
    ClassName: "CPSC 304 - Databases",
    Organization: "UBC",
    StudentCount: 80,
    MaxTeamSize: 3,
    MatchingStatus: "awaiting-start",
  },
];

const memberClasses: ClassItem[] = [
  {
    ClassID: "m1",
    ClassName: "CPSC 1XX - Intro to Web Development",
    Organization: "Tech Academy",
    StudentCount: 30,
    MaxTeamSize: 5,
    MatchingStatus: "questions",
  },
  {
    ClassID: "m2",
    ClassName: "CPSC 322 - AI and Machine Learning",
    Organization: "UBC",
    StudentCount: 45,
    MaxTeamSize: 4,
    MatchingStatus: "ranking",
  },
  {
    ClassID: "m3",
    ClassName: "CPSC 221 - Data Structures",
    Organization: "UBC",
    StudentCount: 35,
    MaxTeamSize: 3,
    MatchingStatus: "awaiting-start",
  },
];

function getStatusColor(status: string) {
  switch (status) {
    case "questions":
      return "yellow";
    case "ranking":
      return "violet";
    case "awaiting-start":
      return "gray";
    case "complete":
      return "green";
    default:
      return "gray";
  }
}

export function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/");
  }, [user, navigate]);

  if (!user) return null;

  const isCoordinator = user.role === "coordinator";
  const classData = isCoordinator ? coordinatorClasses : memberClasses;

  return (
    <div>
      <LoggedHeader />
      <Box maw={900} mx="auto" p="md" mt="xl">
        <Group justify="space-between" mb="xl">
          <div>
            <Title order={2}>
              {isCoordinator ? "Your Classes" : "My Classes"}
            </Title>
            <Text c="dimmed" size="sm">
              Welcome back, {user.name}
            </Text>
          </div>
          {isCoordinator && (
            <Button onClick={() => navigate("/coordinator")}>
              + Create New Class
            </Button>
          )}
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          {classData.map((cls) => (
            <Card
              key={cls.ClassID}
              withBorder
              padding="lg"
              style={{ cursor: "pointer" }}
              onClick={() =>
                navigate(
                  isCoordinator ? `/classview/${cls.ClassID}` : "/userprofile",
                )
              }
            >
              <Group justify="space-between" mb="xs">
                <Text fw={700} size="sm" style={{ flex: 1 }}>
                  {cls.ClassName}
                </Text>
                <Badge color={getStatusColor(cls.MatchingStatus)} size="sm">
                  {cls.MatchingStatus}
                </Badge>
              </Group>
              <Text size="xs" c="dimmed" mb="md">
                {cls.Organization}
              </Text>
              <Group justify="space-between">
                <div>
                  <Text size="xs" c="dimmed">
                    Students
                  </Text>
                  <Text fw={500} size="sm">
                    {cls.StudentCount}
                  </Text>
                </div>
                <div>
                  <Text size="xs" c="dimmed">
                    Team Size
                  </Text>
                  <Text fw={500} size="sm">
                    {cls.MaxTeamSize}
                  </Text>
                </div>
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      </Box>
    </div>
  );
}
