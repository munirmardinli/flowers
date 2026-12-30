import Container, { type ContainerProps } from "@mui/material/Container";

export function PageContainer({ sx, ...props }: ContainerProps) {
  return (
    <Container
      maxWidth="lg"
      {...props}
      sx={{
        px: { xs: 2, sm: 3 },
        ...sx,
      }}
    />
  );
}
