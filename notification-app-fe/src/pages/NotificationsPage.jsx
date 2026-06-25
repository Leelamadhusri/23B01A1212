import { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [readNotifications, setReadNotifications] = useState([]);

  const { notifications, loading, error } = useNotifications();

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((notification) => notification.Type === filter);

  const priorityNotifications = [...notifications]
    .filter((notification) => notification.Type === "Placement")
    .sort(
      (a, b) =>
        new Date(b.Timestamp) - new Date(a.Timestamp)
    )
    .slice(0, 3);

  const otherNotifications =
    filter === "All"
      ? notifications.filter(
          (notification) =>
            !priorityNotifications.some(
              (priority) => priority.ID === notification.ID
            )
        )
      : filteredNotifications;

  const ITEMS_PER_PAGE = 5;

  const pageNotifications = otherNotifications.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const pageCount = Math.ceil(
    otherNotifications.length / ITEMS_PER_PAGE
  );

  const unreadCount = notifications.filter(
    (notification) =>
      !readNotifications.includes(notification.ID)
  ).length;

  const markAsRead = (id) => {
    if (!readNotifications.includes(id)) {
      setReadNotifications((prev) => [...prev, id]);
    }
  };

  const handleFilterChange = (_, newFilter) => {
    if (newFilter !== null) {
      setFilter(newFilter);
      setPage(1);
    }
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  return (
    <Box
      sx={{
        maxWidth: 900,
        mx: "auto",
        px: { xs: 2, sm: 3, md: 4 },
        py: 4,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <Badge badgeContent={unreadCount} color="primary">
          <NotificationsIcon sx={{ fontSize: 30 }} />
        </Badge>

        <Typography variant="h4" fontWeight="bold">
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box mb={3}>
        <NotificationFilter
          value={filter}
          onChange={handleFilterChange}
        />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={5}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">
          Failed to load notifications: {error}
        </Alert>
      )}

      {!loading &&
        !error &&
        filteredNotifications.length === 0 && (
          <Alert severity="info">
            No notifications found.
          </Alert>
        )}

      {!loading &&
        !error &&
        filter === "All" &&
        priorityNotifications.length > 0 && (
          <>
            <Typography variant="h6" sx={{ mb: 2 }}>
              ⭐ Priority Notifications
            </Typography>

            <Stack spacing={2} mb={4}>
              {priorityNotifications.map((notification) => (
                <NotificationCard
                  key={notification.ID}
                  notification={notification}
                  isRead={readNotifications.includes(notification.ID)}
                  onClick={() => markAsRead(notification.ID)}
                />
              ))}
            </Stack>
          </>
        )}

      {!loading &&
        !error &&
        (filter === "All"
          ? pageNotifications.length > 0
          : filteredNotifications.length > 0) && (
          <>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {filter === "All"
                ? "All Notifications"
                : `${filter} Notifications`}
            </Typography>

            <Stack spacing={2}>
              {(filter === "All"
                ? pageNotifications
                : filteredNotifications
              ).map((notification) => (
                <NotificationCard
                  key={notification.ID}
                  notification={notification}
                  isRead={readNotifications.includes(notification.ID)}
                  onClick={() => markAsRead(notification.ID)}
                />
              ))}
            </Stack>
          </>
        )}

      {!loading &&
        !error &&
        filter === "All" &&
        pageCount > 1 && (
          <Box display="flex" justifyContent="center" mt={4}>
            <Pagination
              page={page}
              count={pageCount}
              onChange={handlePageChange}
              color="primary"
              shape="rounded"
              siblingCount={1}
              boundaryCount={1}
            />
          </Box>
        )}
    </Box>
  );
}