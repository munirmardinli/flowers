"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { FormEvent, useMemo, useState } from "react";
import type { ContactFormCopy } from "@/modular/types";
import { business } from "@/lib/site";

interface ContactFormProps {
  copy: ContactFormCopy;
}

type FieldName = "name" | "email" | "phone" | "message" | "consent";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[\d\s/().-]{6,}$/;

function emptyValues(): FormValues {
  return { name: "", email: "", phone: "", message: "", consent: false };
}

function validate(values: FormValues, copy: ContactFormCopy) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.name) errors.name = copy.requiredField;
  if (!values.message) errors.message = copy.requiredField;
  if (!values.consent) errors.consent = copy.requiredField;

  if (!values.email && !values.phone) {
    errors.email = copy.contactRequired;
    errors.phone = copy.contactRequired;
  } else {
    if (values.email && !emailPattern.test(values.email)) {
      errors.email = copy.invalidEmail;
    }
    if (values.phone && !phonePattern.test(values.phone)) {
      errors.phone = copy.invalidPhone;
    }
  }

  return errors;
}

export function ContactForm({ copy }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const errors = useMemo(() => validate(values, copy), [values, copy]);
  const visible = (field: FieldName) =>
    (submitted || touched[field]) && Boolean(errors[field]);

  function markTouched(field: FieldName) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setSuccess(false);
    setFormError("");

    const nextErrors = validate(values, copy);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(copy.required);
      return;
    }

    const body = [
      `${copy.name}: ${values.name}`,
      `${copy.email}: ${values.email || "-"}`,
      `${copy.phone}: ${values.phone || "-"}`,
      "",
      values.message,
    ].join("\n");

    try {
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
        `${copy.title} – ${values.name}`,
      )}&body=${encodeURIComponent(body)}`;
      setSuccess(true);
    } catch {
      setFormError(copy.error);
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
        <TextField
          name="name"
          label={copy.name}
          placeholder={copy.requiredField}
          slotProps={{ inputLabel: { shrink: true } }}
          value={values.name}
          onChange={(event) =>
            setValues((current) => ({ ...current, name: event.target.value.trimStart() }))
          }
          onBlur={() => {
            setValues((current) => ({ ...current, name: current.name.trim() }));
            markTouched("name");
          }}
          error={visible("name")}
          helperText={visible("name") ? errors.name : " "}
          required
          fullWidth
        />
        <TextField
          name="email"
          type="email"
          label={copy.email}
          placeholder={copy.contactRequired}
          slotProps={{ inputLabel: { shrink: true } }}
          value={values.email}
          onChange={(event) =>
            setValues((current) => ({ ...current, email: event.target.value.trim() }))
          }
          onBlur={() => markTouched("email")}
          error={visible("email") || (touched.phone && Boolean(errors.email))}
          helperText={
            visible("email") || (touched.phone && errors.email) ? errors.email : " "
          }
          fullWidth
        />
        <TextField
          name="phone"
          label={copy.phone}
          placeholder={copy.contactRequired}
          slotProps={{ inputLabel: { shrink: true } }}
          value={values.phone}
          onChange={(event) =>
            setValues((current) => ({ ...current, phone: event.target.value }))
          }
          onBlur={() => {
            setValues((current) => ({ ...current, phone: current.phone.trim() }));
            markTouched("phone");
          }}
          error={visible("phone") || (touched.email && Boolean(errors.phone))}
          helperText={
            visible("phone") || (touched.email && errors.phone) ? errors.phone : " "
          }
          fullWidth
        />
        <TextField
          name="message"
          label={copy.message}
          placeholder={copy.requiredField}
          slotProps={{ inputLabel: { shrink: true } }}
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({ ...current, message: event.target.value }))
          }
          onBlur={() => {
            setValues((current) => ({ ...current, message: current.message.trim() }));
            markTouched("message");
          }}
          error={visible("message")}
          helperText={visible("message") ? errors.message : " "}
          required
          fullWidth
          multiline
          minRows={5}
        />
        <Box>
          <FormControlLabel
            control={
              <Checkbox
                name="consent"
                checked={values.consent}
                onChange={(event) =>
                  setValues((current) => ({ ...current, consent: event.target.checked }))
                }
                onBlur={() => markTouched("consent")}
                required
              />
            }
            label={copy.consent}
          />
          {visible("consent") ? (
            <FormHelperText error>{copy.requiredField}</FormHelperText>
          ) : null}
        </Box>
        {formError ? <Alert severity="error">{formError}</Alert> : null}
        {success ? <Alert severity="success">{copy.success}</Alert> : null}
        <Button type="submit" variant="contained" size="large">
          {copy.submit}
        </Button>
      </Stack>
    </Box>
  );
}
