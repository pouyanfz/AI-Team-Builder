import React, { useState } from "react";
import {
  Card,
  Group,
  Text,
  Button,
  Stack,
  Paper,
  Avatar,
  Badge,
  Slider,
  Title,
  SimpleGrid,
  Box,
  ActionIcon,
} from "@mantine/core";
function IconArrowUp({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
    </svg>
  );
}
function IconArrowDown({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
    </svg>
  );
}
function IconCheck({ size = 48, color = "green" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
import classes from "./styles.module.css";
import { LoggedHeader } from "../../components/LoggedHeader";

// Types
interface ClassInfo {
  ClassID: string;
  ClassName: string;
  Organization: string;
  MaxTeamSize: number;
  RankingDuration: string;
  RankingStartTime: string;
  MatchingStatus: "questions" | "ranking" | "awaiting-start" | "complete";
  Questions?: Record<string, string>;
  Groups?: GroupInfo[];
}

interface GroupInfo {
  GroupID: string;
  GroupName: string;
  Members: string[];
}

interface UserData {
  UserID: string;
  DisplayName: string;
  Email: string;
  Introduction: string;
  Organization: string;
  UserType: string;
  Classes: ClassInfo[];
}

// Dummy data (replace with API fetch)
const dummyData: UserData = {
  UserID: "e2a0d64a-d8a6-47c9-9f1f-2e0a5c1f5b0b",
  DisplayName: "John Doe",
  Email: "johndoe@example.com",
  Introduction:
    "Hi, I'm John Doe, a software engineer at Tech Corp. I'm passionate about web development and AI.",
  Organization: "UBC",
  UserType: "member",
  Classes: [
    {
      ClassID: "a1b2c3d4-e5f6-4a7b-9a8c-2b3c4d5e6f7a",
      ClassName: "CPSC 1XX - Intro to Web Development",
      Organization: "Tech Academy",
      MaxTeamSize: 5,
      RankingDuration: "30 days",
      RankingStartTime: "2025-01-01T00:00:00Z",
      MatchingStatus: "questions",
      Questions: {
        Coding: "How comfortable are you with coding in JavaScript?",
        Communication: "How good a communicator are you?",
        Speed: "How fast do you typically complete projects?",
      },
    },
    {
      ClassID: "d4c3b2a1-e6f7-4a8b-9c7d-1e2f3g4h5i6j",
      ClassName: "CPSC 322 - AI and Machine Learning",
      Organization: "AI Institute",
      MaxTeamSize: 4,
      RankingDuration: "45 days",
      RankingStartTime: "2025-02-01T00:00:00Z",
      MatchingStatus: "ranking",
      Groups: [
        { GroupID: "g1", GroupName: "Group A", Members: ["Alice", "Bob", "Charlie"] },
        { GroupID: "g2", GroupName: "Group B", Members: ["Dave", "Eve", "Frank"] },
        { GroupID: "g3", GroupName: "Group C", Members: ["Grace", "Heidi", "Ivan"] },
      ],
    },
    {
      ClassID: "x1y2z3w4-e5f6-4a7b-9a8c-2b3c4d5e6f7g",
      ClassName: "CPSC 221 - Data Structures",
      Organization: "UBC",
      MaxTeamSize: 3,
      RankingDuration: "N/A",
      RankingStartTime: "",
      MatchingStatus: "awaiting-start",
    },
  ],
};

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

// Reusable class card
export function CardWithStats({
  classInfo,
  onClick,
}: {
  classInfo: ClassInfo;
  onClick: () => void;
}) {
  return (
    <Card
      withBorder
      padding="lg"
      className={classes.card}
      style={{ cursor: "pointer" }}
      onClick={onClick}
    >
      <Group justify="space-between" mb="xs">
        <Text fw={700} size="sm" className={classes.title}>
          {classInfo.ClassName}
        </Text>
        <Badge color={getStatusColor(classInfo.MatchingStatus)} size="sm">
          {classInfo.MatchingStatus}
        </Badge>
      </Group>
      <Text size="xs" c="dimmed" mb="md">
        {classInfo.Organization}
      </Text>
      <Card.Section className={classes.footer}>
        <div>
          <Text size="xs" c="dimmed">
            Max Team Size
          </Text>
          <Text fw={500} size="sm">
            {classInfo.MaxTeamSize}
          </Text>
        </div>
        <div>
          <Text size="xs" c="dimmed">
            Duration
          </Text>
          <Text fw={500} size="sm">
            {classInfo.RankingDuration}
          </Text>
        </div>
      </Card.Section>
    </Card>
  );
}

function UserProfileHeader({ user }: { user: UserData }) {
  return (
    <Paper p="xl" withBorder radius="md" mb="xl">
      <Group gap="xl">
        <Avatar size={72} radius="xl" color="blue">
          {user.DisplayName[0]}
        </Avatar>
        <Box style={{ flex: 1 }}>
          <Group gap="sm" mb={4}>
            <Title order={3}>{user.DisplayName}</Title>
            <Badge
              variant="light"
              color={user.UserType === "coordinator" ? "orange" : "blue"}
            >
              {user.UserType}
            </Badge>
          </Group>
          <Text size="sm" c="dimmed">
            {user.Email}
          </Text>
          <Text size="sm" c="dimmed" mb="xs">
            {user.Organization}
          </Text>
          <Text size="sm">{user.Introduction}</Text>
        </Box>
      </Group>
    </Paper>
  );
}

function Questionnaire({
  classInfo,
  onBack,
}: {
  classInfo: ClassInfo;
  onBack: () => void;
}) {
  const questions = classInfo.Questions || {};
  const [answers, setAnswers] = useState<Record<string, number>>(
    Object.fromEntries(Object.keys(questions).map((key) => [key, 3]))
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    // TODO: replace console.log with actual API call
    console.log("Submitting answers for class", classInfo.ClassID, answers);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Paper p="xl" withBorder radius="md">
        <Stack align="center" gap="md">
          <IconCheck size={48} color="green" />
          <Title order={3}>Responses Submitted!</Title>
          <Text c="dimmed">Your answers have been recorded.</Text>
          <Button variant="subtle" onClick={onBack}>
            Back to Classes
          </Button>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper p="xl" withBorder radius="md">
      <Title order={3} mb="lg">
        {classInfo.ClassName} — Questionnaire
      </Title>
      <Stack gap="xl">
        {Object.entries(questions).map(([key, question]) => (
          <Box key={key}>
            <Text fw={500} mb="sm">
              {question}
            </Text>
            <Group gap="md" align="center">
              <Text size="sm" c="dimmed" w={110}>
                Strongly Disagree
              </Text>
              <Slider
                style={{ flex: 1 }}
                min={1}
                max={5}
                step={1}
                marks={[1, 2, 3, 4, 5].map((v) => ({
                  value: v,
                  label: String(v),
                }))}
                value={answers[key]}
                onChange={(val) =>
                  setAnswers((prev) => ({ ...prev, [key]: val }))
                }
              />
              <Text size="sm" c="dimmed" w={110} ta="right">
                Strongly Agree
              </Text>
            </Group>
          </Box>
        ))}
      </Stack>
      <Group justify="space-between" mt="xl">
        <Button variant="subtle" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleSubmit}>Submit Answers</Button>
      </Group>
    </Paper>
  );
}

function RankingSystem({
  classInfo,
  onBack,
}: {
  classInfo: ClassInfo;
  onBack: () => void;
}) {
  const [groups, setGroups] = useState<GroupInfo[]>(classInfo.Groups || []);
  const [submitted, setSubmitted] = useState(false);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const next = [...groups];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    setGroups(next);
  };

  const moveDown = (index: number) => {
    if (index === groups.length - 1) return;
    const next = [...groups];
    [next[index + 1], next[index]] = [next[index], next[index + 1]];
    setGroups(next);
  };

  const handleSubmit = async () => {
    const ranking = groups.map((g, i) => ({ rank: i + 1, groupId: g.GroupID }));
    // TODO: replace console.log with actual API call
    console.log("Submitting ranking for class", classInfo.ClassID, ranking);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Paper p="xl" withBorder radius="md">
        <Stack align="center" gap="md">
          <IconCheck size={48} color="green" />
          <Title order={3}>Ranking Submitted!</Title>
          <Text c="dimmed">Your group preferences have been recorded.</Text>
          <Button variant="subtle" onClick={onBack}>
            Back to Classes
          </Button>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper p="xl" withBorder radius="md">
      <Title order={3} mb="xs">
        {classInfo.ClassName} — Rank Groups
      </Title>
      <Text c="dimmed" size="sm" mb="lg">
        Use the arrows to rank the groups from most preferred (1) to least
        preferred.
      </Text>
      <Stack gap="sm">
        {groups.map((group, index) => (
          <Paper key={group.GroupID} p="md" withBorder radius="sm">
            <Group justify="space-between">
              <Group gap="md">
                <Badge size="lg" circle>
                  {index + 1}
                </Badge>
                <Box>
                  <Text fw={600}>{group.GroupName}</Text>
                  <Text size="sm" c="dimmed">
                    {group.Members.join(", ")}
                  </Text>
                </Box>
              </Group>
              <Group gap="xs">
                <ActionIcon
                  variant="subtle"
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                >
                  <IconArrowUp size={16} />
                </ActionIcon>
                <ActionIcon
                  variant="subtle"
                  onClick={() => moveDown(index)}
                  disabled={index === groups.length - 1}
                >
                  <IconArrowDown size={16} />
                </ActionIcon>
              </Group>
            </Group>
          </Paper>
        ))}
      </Stack>
      <Group justify="space-between" mt="xl">
        <Button variant="subtle" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleSubmit}>Submit Ranking</Button>
      </Group>
    </Paper>
  );
}

// Main Component
export function UserProfile() {
  const [userData] = useState<UserData>(dummyData);
  const [selectedClass, setSelectedClass] = useState<ClassInfo | null>(null);

  // TODO: fetch real user data
  // const { user } = useAuth();
  // useEffect(() => { fetchUser(user.id).then(setUserData); }, []);

  if (selectedClass) {
    let content: React.ReactNode;

    if (
      selectedClass.MatchingStatus === "questions" &&
      selectedClass.Questions
    ) {
      content = (
        <Questionnaire
          classInfo={selectedClass}
          onBack={() => setSelectedClass(null)}
        />
      );
    } else if (
      selectedClass.MatchingStatus === "ranking" &&
      selectedClass.Groups
    ) {
      content = (
        <RankingSystem
          classInfo={selectedClass}
          onBack={() => setSelectedClass(null)}
        />
      );
    } else {
      content = (
        <Paper p="xl" withBorder radius="md">
          <Stack align="center" gap="md">
            <Title order={3}>{selectedClass.ClassName}</Title>
            <Badge
              size="lg"
              color={getStatusColor(selectedClass.MatchingStatus)}
            >
              {selectedClass.MatchingStatus}
            </Badge>
            <Text c="dimmed">
              {selectedClass.MatchingStatus === "awaiting-start"
                ? "This class hasn't started the matching process yet. Check back later."
                : selectedClass.MatchingStatus === "complete"
                  ? "Team assignments are finalized."
                  : "No actions required at this time."}
            </Text>
            <Button variant="subtle" onClick={() => setSelectedClass(null)}>
              Back to Classes
            </Button>
          </Stack>
        </Paper>
      );
    }

    return (
      <div>
        <LoggedHeader />
        <Box maw={700} mx="auto" p="md" mt="xl">
          {content}
        </Box>
      </div>
    );
  }

  return (
    <div>
      <LoggedHeader />
      <Box maw={900} mx="auto" p="md" mt="xl">
        <UserProfileHeader user={userData} />
        <Title order={4} mb="md">
          Your Classes
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          {userData.Classes.map((classInfo) => (
            <CardWithStats
              key={classInfo.ClassID}
              classInfo={classInfo}
              onClick={() => setSelectedClass(classInfo)}
            />
          ))}
        </SimpleGrid>
      </Box>
    </div>
  );
}
