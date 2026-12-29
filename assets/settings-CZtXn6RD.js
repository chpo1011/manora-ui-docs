var e=`import { useState, type FormEvent } from 'react';
import {
  Avatar, Button, Card, CardBody, CardFooter, CardHeader, ConfirmDialog, Container, Grid, Heading, HStack, Radio,
  RadioGroup, Select, Stack, Switch, Tab, TabList, TabPanel, Tabs, Text, Textarea, TextField, toast, Toaster,
} from '@manora-ui/react';

const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));

function Profile() {
  const [name, setName] = useState('Anna Berg');
  const [error, setError] = useState<string>();

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return setError('Enter your name.');
    setError(undefined);
    toast({ title: 'Profile saved', color: 'success' });
  };

  return (
    <Card variant="outline">
      <form noValidate onSubmit={save}>
        <CardHeader><Heading level={2} size="md">Profile</Heading></CardHeader>
        <CardBody>
          <Stack gap={5}>
            <HStack gap={4}>
              <Avatar name={name.trim() || 'Unknown'} size="xl" color="primary" />
              <Text color="muted">Other people see this on your comments.</Text>
            </HStack>
            <Grid minChildWidth={220} gap={4}>
              <TextField label="Name" autoComplete="name" value={name} error={error} onChange={(event) => setName(event.target.value)} />
              <TextField label="Email" type="email" autoComplete="email" defaultValue="anna@example.com" />
              <Select label="Language" defaultValue="en">
                <option value="en">English</option>
                <option value="de">German</option>
                <option value="th">Thai</option>
              </Select>
              <Select label="Date format" defaultValue="long">
                <option value="long">31 December 2026</option>
                <option value="short">31.12.2026</option>
                <option value="iso">2026-12-31</option>
              </Select>
            </Grid>
            <Textarea label="About you" description="A few words are enough." rows={3} />
          </Stack>
        </CardBody>
        <CardFooter><Button type="submit">Save profile</Button></CardFooter>
      </form>
    </Card>
  );
}

function Notifications() {
  const [email, setEmail] = useState(true);
  return (
    <Card variant="outline">
      <CardHeader><Heading level={2} size="md">Notifications</Heading></CardHeader>
      <CardBody>
        <Stack gap={5}>
          <Switch
            label="Send me emails" description="About comments, messages and news."
            checked={email} onChange={(event) => setEmail(event.target.checked)}
          />
          <RadioGroup label="How often" defaultValue="daily" disabled={!email}>
            <Radio value="now" label="Right away" />
            <Radio value="daily" label="Once a day" description="Every morning, if there is something new." />
            <Radio value="weekly" label="Once a week" description="On Monday." />
          </RadioGroup>
          <Switch label="Show messages on this device" defaultChecked />
          <Switch label="Play a sound" />
        </Stack>
      </CardBody>
    </Card>
  );
}

function Account() {
  const [asking, setAsking] = useState(false);
  return (
    <Stack gap={5}>
      <Card variant="outline">
        <CardHeader><Heading level={2} size="md">Your data</Heading></CardHeader>
        <CardBody><Text>Get a copy of everything you have saved here. We send you an email when it is ready.</Text></CardBody>
        <CardFooter>
          <Button variant="outline" onClick={() => toast({ title: 'We are preparing your data', color: 'primary' })}>Request a copy</Button>
        </CardFooter>
      </Card>
      <Card variant="left-accent" color="danger">
        <CardHeader><Heading level={2} size="md">Delete account</Heading></CardHeader>
        <CardBody><Text>This deletes your profile, comments and messages for good.</Text></CardBody>
        <CardFooter><Button color="danger" onClick={() => setAsking(true)}>Delete account</Button></CardFooter>
      </Card>
      <ConfirmDialog
        open={asking} onClose={() => setAsking(false)} title="Delete your account?" confirmLabel="Delete account" color="danger"
        onConfirm={async () => {
          await wait(); // Replace this with a request to your server.
          toast({ title: 'Account deleted', color: 'success' });
        }}
      >
        You cannot get it back later.
      </ConfirmDialog>
    </Stack>
  );
}

export default function Settings() {
  return (
    <Container padding={5}>
      <Stack gap={5}>
        <Heading level={1} size="xl">Settings</Heading>
        <Tabs defaultValue="profile">
          <TabList label="Settings">
            <Tab value="profile">Profile</Tab>
            <Tab value="notifications">Notifications</Tab>
            <Tab value="account">Account</Tab>
          </TabList>
          <TabPanel value="profile"><Profile /></TabPanel>
          <TabPanel value="notifications"><Notifications /></TabPanel>
          <TabPanel value="account"><Account /></TabPanel>
        </Tabs>
      </Stack>
      <Toaster />
    </Container>
  );
}
`;export{e as default};