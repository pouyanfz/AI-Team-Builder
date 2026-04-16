import InstagramIcon from "../../assets/icons/brand-instagram.svg";
import XIcon from "../../assets/icons/brand-x.svg";
import YouTubeIcon from "../../assets/icons/brand-youtube.svg";
import { ActionIcon, Container, Group, Text } from "@mantine/core";
import FairTeamsLogo from "../logo";
import classes from "./styles.module.css";

const data = [
  {
    title: "Product",
    links: [
      { label: "How it works", link: "#" },
      { label: "Features", link: "#" },
      { label: "FAQ", link: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", link: "#" },
      { label: "Documentation", link: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", link: "#" },
      { label: "Terms of Service", link: "#" },
    ],
  },
];

export function Footer() {
  const groups = data.map((group) => {
    const links = group.links.map((link, index) => (
      <Text<"a">
        key={index}
        className={classes.link}
        component="a"
        href={link.link}
        onClick={(event) => event.preventDefault()}
      >
        {link.label}
      </Text>
    ));

    return (
      <div className={classes.wrapper} key={group.title}>
        <Text className={classes.title}>{group.title}</Text>
        {links}
      </div>
    );
  });

  return (
    <footer className={classes.footer}>
      <Container className={classes.inner}>
        <div className={classes.logo}>
          <FairTeamsLogo width={160} height={37} />
          <Text size="xs" c="dimmed" className={classes.description}>
            AI-powered fair team builder for classrooms
          </Text>
        </div>
        <div className={classes.groups}>{groups}</div>
      </Container>
      <Container className={classes.afterFooter}>
        <Text c="dimmed" size="sm">
          © 2026 FairTeams. All rights reserved.
        </Text>

        <Group
          gap={0}
          className={classes.social}
          justify="flex-end"
          wrap="nowrap"
        >
          <ActionIcon size="lg" color="gray" variant="subtle">
            <img
              src={InstagramIcon}
              alt="Instagram"
              style={{ width: "18px", height: "18px" }}
            />
          </ActionIcon>
          <ActionIcon size="lg" color="gray" variant="subtle">
            <img
              src={YouTubeIcon}
              alt="YouTube"
              style={{ width: "18px", height: "18px" }}
            />
          </ActionIcon>
          <ActionIcon size="lg" color="gray" variant="subtle">
            <img
              src={XIcon}
              alt="X"
              style={{ width: "18px", height: "18px" }}
            />
          </ActionIcon>
        </Group>
      </Container>
    </footer>
  );
}
