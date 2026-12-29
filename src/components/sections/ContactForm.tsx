"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { FormEvent, useState } from "react";
import type { ContactFormCopy } from "@/modular/types";
import { business } from "@/lib/site";

interface ContactFormProps {
  copy: ContactFormCopy;
}

export function ContactForm({ copy }: ContactFormProps) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent") === "on";

    if (!name || !message || !consent) {
      setError(copy.required);
      return;
    }
    if (!email && !phone) {
      setError(copy.contactHint);
      return;
    }

    const body = [
      `${copy.name}: ${name}`,
      `${copy.email}: ${email || "-"}`,
      `${copy.phone}: ${phone || "-"}`,
      "",
      message,
    ].join("\n");

    try {
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
        `${copy.title} – ${name}`,
      )}&body=${encodeURIComponent(body)}`;
      setSuccess(true);
    } catch {
      setError(copy.error);
    }
  }

  return (
    <Box component="form" onSubmit={onSubmit} noValidate>
      <Typography variant="h4" component="h2" sx={{ mb: 1 }}>
        {copy.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {copy.intro}
      </Typography>
      <Stack spacing={2}>
        <TextField name="name" label={copy.name} required fullWidth />
        <TextField name="email" type="email" label={copy.email} fullWidth />
        <TextField name="phone" label={copy.phone} fullWidth />
        <TextField
          name="message"
          label={copy.message}
          required
          fullWidth
          multiline
          minRows={5}
        />
        <FormControlLabel
          control={<Checkbox name="consent" required />}
          label={copy.consent}
        />
        {error ? <Alert severity="error">{error}</Alert> : null}
        {success ? <Alert severity="success">{copy.success}</Alert> : null}
        <Button type="submit" variant="contained" size="large">
          {copy.submit}
        </Button>
      </Stack>
    </Box>
  );
}
