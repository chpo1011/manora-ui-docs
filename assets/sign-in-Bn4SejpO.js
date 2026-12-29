var e=`import { useRef, useState, type FormEvent } from 'react';
import {
  Alert, Button, Card, Center, Checkbox, Divider, Heading, Link, Spinner, Stack, Text, TextField,
} from '@manora-ui/react';

// Replace this with a request to your server.
async function signIn(email: string, password: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (password !== 'banana') throw new Error(\`Wrong password for \${email}\`);
}

const focus = (element: HTMLElement | null) => element?.focus();

export default function SignIn() {
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<string>();
  const emailInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const email = emailInput.current!.value.trim();
    const password = passwordInput.current!.value;
    const wrong = {
      ...(!/^\\S+@\\S+$/.test(email) && { email: 'Enter your email address, like name@example.com.' }),
      ...(!password && { password: 'Enter your password.' }),
    };
    setErrors(wrong);
    setFailed(false);
    if (wrong.email) return emailInput.current!.focus();
    if (wrong.password) return passwordInput.current!.focus();

    setBusy(true);
    try {
      await signIn(email, password);
      setUser(email);
    } catch {
      setFailed(true);
      passwordInput.current?.select();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Center padding={5} style={{ minHeight: 560 }}>
      <Card size="lg" style={{ width: '100%', maxWidth: 400, padding: 32 }}>
        {user ? (
          <Stack gap={4}>
            <Heading level={1} size="lg" ref={focus} tabIndex={-1} style={{ outline: 'none' }}>Welcome back</Heading>
            <Text color="muted">You are signed in as {user}.</Text>
            <Button variant="outline" onClick={() => setUser(undefined)}>Sign out</Button>
          </Stack>
        ) : (
          <Stack gap={5}>
            <Stack gap={1}>
              <Heading level={1} size="lg">Sign in</Heading>
              <Text color="muted">Good to see you again.</Text>
            </Stack>
            {failed && <Alert color="danger" title="The email or password is wrong">Check both and try again.</Alert>}
            <form noValidate onSubmit={submit}>
              <Stack gap={4}>
                <TextField
                  ref={emailInput} label="Email" type="email" name="email" autoComplete="username"
                  placeholder="name@example.com" error={errors.email}
                />
                <TextField
                  ref={passwordInput} label="Password" type="password" name="password" autoComplete="current-password"
                  error={errors.password}
                />
                <Checkbox label="Stay signed in" name="remember" />
                <Button type="submit" icon={busy && <Spinner size="sm" />} aria-busy={busy}>
                  {busy ? 'Signing in…' : 'Sign in'}
                </Button>
              </Stack>
            </form>
            <Text size="sm"><Link href="#">Forgot your password?</Link></Text>
            <Divider />
            <Text size="sm" color="muted">No account yet? <Link href="#">Create one</Link></Text>
          </Stack>
        )}
      </Card>
    </Center>
  );
}
`;export{e as default};