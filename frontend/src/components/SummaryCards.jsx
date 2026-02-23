import { Box, Paper, Typography } from "@mui/material";

const SummaryCards = ({ totalIncome, totalExpense, balance }) => {
  const cards = [
    { title: "Total Income", value: totalIncome, color: "#166534" },
    { title: "Total Expense", value: totalExpense, color: "#b91c1c" },
    { title: "Balance", value: balance, color: "#1d4ed8" },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
      }}
    >
      {cards.map((card) => (
        <Paper key={card.title} sx={{ p: 2, borderLeft: `6px solid ${card.color}` }}>
          <Typography variant="subtitle2">{card.title}</Typography>
          <Typography variant="h5" fontWeight={700}>
            ${card.value.toFixed(2)}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default SummaryCards;
