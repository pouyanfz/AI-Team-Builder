import { Burger, Button, Container, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/auth";
import classes from "./styles.module.css";
import FairTeamsLogo from "../logo";

export function LoggedHeader() {
  const [opened, { toggle }] = useDisclosure(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className={classes.header}>
      <Container size="md" className={classes.inner}>
        <FairTeamsLogo
          width={160}
          height={37}
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/home")}
        />

        <Group gap={5} visibleFrom="xs">
          <a
            className={classes.link}
            href="/home"
            onClick={(e) => {
              e.preventDefault();
              navigate("/home");
            }}
          >
            Home
          </a>
        </Group>

        <Group gap="sm">
          <Button
            variant="subtle"
            size="sm"
            onClick={handleLogout}
            visibleFrom="xs"
          >
            Logout
          </Button>
          <Burger opened={opened} onClick={toggle} hiddenFrom="xs" size="sm" />
        </Group>
      </Container>
    </header>
  );
}
