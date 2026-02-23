import {
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const TransactionsTable = ({ rows, title = "Transactions", onEdit, onDelete }) => (
  <Paper sx={{ p: 2 }}>
    <Typography variant="h6" mb={1}>
      {title}
    </Typography>
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Date</TableCell>
          <TableCell>Type</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Description</TableCell>
          <TableCell align="right">Amount</TableCell>
          {(onEdit || onDelete) ? <TableCell align="center">Actions</TableCell> : null}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((item) => (
          <TableRow key={item._id}>
            <TableCell>{item.date.slice(0, 10)}</TableCell>
            <TableCell>{item.type}</TableCell>
            <TableCell>{item.category?.name || "N/A"}</TableCell>
            <TableCell>{item.description || "-"}</TableCell>
            <TableCell align="right">${item.amount.toFixed(2)}</TableCell>
            {(onEdit || onDelete) ? (
              <TableCell align="center">
                <Stack direction="row" justifyContent="center">
                  {onEdit ? (
                    <IconButton size="small" onClick={() => onEdit(item)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  ) : null}
                  {onDelete ? (
                    <IconButton size="small" color="error" onClick={() => onDelete(item._id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  ) : null}
                </Stack>
              </TableCell>
            ) : null}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Paper>
);

export default TransactionsTable;
