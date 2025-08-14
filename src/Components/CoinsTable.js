import React, { useState, useEffect } from "react";
import {
    Container,
    Typography,
    TextField,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    LinearProgress,
    TablePagination,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CoinList, options } from "../config/api";
import { CryptoState } from "../CryptoContext";

export function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const CoinsTable = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const { currency, symbol } = CryptoState();
    const navigate = useNavigate();

    const fetchCoins = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(CoinList(currency), options);
            setCoins(data);
        } catch (err) {
            console.error("Error fetching coins:", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCoins();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currency]);

    const handleSearch = () => {
        return coins.filter(
            (coin) =>
                coin.name.toLowerCase().includes(search.toLowerCase()) ||
                coin.symbol.toLowerCase().includes(search.toLowerCase())
        );
    };

    return (
        <Container sx={{ textAlign: "center" }}>
            <Typography
                variant="h4"
                sx={{ margin: 4, fontFamily: "Roboto", fontWeight: "bold" }}
            >
                Cryptocurrency Prices by Market Cap
            </Typography>

            <TextField
                label="Search for a cryptocurrency..."
                variant="outlined"
                sx={{ marginBottom: 3, width: "100%", color: "white"}}
                onChange={(e) => setSearch(e.target.value)}
            />

            <TableContainer component={Paper}>
                {loading ? (
                    <LinearProgress sx={{ backgroundColor: "gold" }} />
                ) : (
                    <Table>
                        <TableHead sx={{ backgroundColor: "#EEBC1D" }}>
                            <TableRow>
                                {["Coin", "Price", "24h Change", "Market Cap"].map((head) => (
                                    <TableCell
                                        key={head}
                                        align={head === "Coin" ? "left" : "right"}
                                        sx={{ color: "black", fontWeight: "bold" }}
                                    >
                                        {head}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {handleSearch()
                                .slice((page - 1) * 10, (page - 1) * 10 + 10)
                                .map((row) => {
                                    const profit = row.price_change_percentage_24h >= 0;

                                    return (
                                        <TableRow
                                            onClick={() => navigate(`/coins/${row.id}`)}
                                            sx={{
                                                backgroundColor: "#16171a",
                                                cursor: "pointer",
                                                "&:hover": { backgroundColor: "#131111" },
                                            }}
                                            key={row.name}
                                        >
                                            <TableCell
                                                component="th"
                                                scope="row"
                                                sx={{
                                                    display: "flex",
                                                    gap: 2,
                                                    alignItems: "center",
                                                }}
                                            >
                                                <img
                                                    src={row?.image}
                                                    alt={row.name}
                                                    height="40"
                                                    style={{ marginBottom: 10 }}
                                                />
                                                <div>
                          <span
                              style={{
                                  textTransform: "uppercase",
                                  fontSize: 18,
                                  fontWeight: 500,
                                  color: "white",
                              }}
                          >
                            {row.symbol}
                          </span>
                                                    <br />
                                                    <span style={{ color: "darkgrey" }}>{row.name}</span>
                                                </div>
                                            </TableCell>

                                            <TableCell align="right" sx={{ color: "white" }}>
                                                {symbol} {numberWithCommas(row.current_price.toFixed(2))}
                                            </TableCell>

                                            <TableCell
                                                align="right"
                                                sx={{
                                                    color: profit ? "rgb(14, 203, 129)" : "red",
                                                    fontWeight: 500,
                                                }}
                                            >
                                                {profit && "+"}
                                                {row.price_change_percentage_24h.toFixed(2)}%
                                            </TableCell>

                                            <TableCell align="right" sx={{color: "white" }}>
                                                {symbol}{" "}
                                                {numberWithCommas(row.market_cap.toString().slice(0, -6))}
                                                M
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                        </TableBody>
                    </Table>
                )}
            </TableContainer>

            {/* Pagination */}
            <TablePagination
                component="div"
                count={handleSearch().length}
                page={page - 1}
                onPageChange={(event, value) => setPage(value + 1)}
                rowsPerPage={10}
                rowsPerPageOptions={[10]}
                sx={{
                    backgroundColor: "#16171a",
                    color: "white",
                    ".MuiTablePagination-select": { color: "white" },
                    ".MuiTablePagination-actions": { color: "white" },
                }}
            />
        </Container>
    );
};

export default CoinsTable;
