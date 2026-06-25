import {
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

export function NotificationCard({
  notification,
  isRead,
  onClick,
}) {
  const chipColor =
    notification.Type === "Placement"
      ? "primary"
      : notification.Type === "Result"
      ? "success"
      : "warning";

  const formattedDate = new Date(
    notification.Timestamp
  ).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: "pointer",
        mb: 2,
        backgroundColor: isRead ? "#ffffff" : "#E3F2FD",
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
        },
      }}
    >
      <CardContent
        sx={{
          py: 2,
          px: 3,
        }}
      >
        <Chip
          label={notification.Type}
          color={chipColor}
          size="small"
        />

        <Typography
          color={isRead ? "text.secondary" : "primary"}
          sx={{
            mt: 1,
            fontWeight: 600,
          }}
        >
          {isRead ? "Read" : "Unread"}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mt: 1,
            fontSize: "1.2rem",
          }}
        >
          {notification.Message}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 1,
          }}
        >
          {formattedDate}
        </Typography>
      </CardContent>
    </Card>
  );
}