import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { SingleCoin, HistoricalChart, options } from "../config/api";
import { CryptoState } from "../CryptoContext";
import axios from "axios";
import {
    Container,
    Typography,
    LinearProgress,
    Box,
    Select,
    MenuItem,
} from "@mui/material";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
} from "chart.js";
import { numberWithCommas } from "./CoinsTable";

// Chart.js registration
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const CoinPage = () => {
    const { id } = useParams();
    const { currency, symbol } = CryptoState();

    const [coin, setCoin] = useState(null);
    const [historicalData, setHistoricalData] = useState([]);
    const [days, setDays] = useState(7);
    const [loading, setLoading] = useState(true);

    const fetchCoin = async () => {
        try {
            const { data } = await axios.get(SingleCoin(id), options);
            setCoin(data);
        } catch (error) {
            console.error("Error fetching coin:", error);
        }
    };

    const fetchHistoricalData = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(HistoricalChart(id, days, currency), options);
            setHistoricalData(data.prices);
        } catch (error) {
            console.error("Error fetching historical data:", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCoin();
        // eslint-disable-next-line
    }, [id]);

    useEffect(() => {
        fetchHistoricalData();
        // eslint-disable-next-line
    }, [currency, days]);

    if (!coin) return <LinearProgress sx={{ backgroundColor: "gold" }} />;

    return (
        <Container sx={{ color: "white", marginTop: 4 }}>
            {/* Coin Header */}
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4 }}>
                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <img src={coin.image.large} alt={coin.name} height="150" />
                    <Typography variant="h3" sx={{ fontWeight: "bold", marginY: 2 }}>
                        {coin.name}
                    </Typography>
                    <Typography
                        variant="subtitle1"
                        sx={{
                            textAlign: "center",
                            color: "lightgrey",
                        }}
                    >
                        {coin.description.en.split(". ")[0]}.
                    </Typography>
                    <Typography variant="h5" sx={{ marginTop: 2 }}>
                        Rank: {coin.market_cap_rank}
                    </Typography>
                    <Typography variant="h5">
                        Current Price: {symbol}{" "}
                        {numberWithCommas(coin.market_data.current_price[currency.toLowerCase()])}
                    </Typography>
                    <Typography variant="h5">
                        Market Cap: {symbol}{" "}
                        {numberWithCommas(coin.market_data.market_cap[currency.toLowerCase()].toString().slice(0, -6))}
                        M
                    </Typography>
                </Box>

                {/* Chart Section */}
                <Box sx={{ flex: 2 }}>
                    {loading ? (
                        <LinearProgress sx={{ backgroundColor: "gold" }} />
                    ) : (
                        <Line
                            data={{
                                labels: historicalData.map((entry) => {
                                    let date = new Date(entry[0]);
                                    let time =
                                        date.getHours() > 12
                                            ? `${date.getHours() - 12}:${date.getMinutes()} PM`
                                            : `${date.getHours()}:${date.getMinutes()} AM`;
                                    return days === 1 ? time : date.toLocaleDateString();
                                }),
                                datasets: [
                                    {
                                        data: historicalData.map((entry) => entry[1]),
                                        label: `Price (Past ${days} Days) in ${currency}`,
                                        borderColor: "#EEBC1D",
                                    },
                                ],
                            }}
                            options={{
                                elements: {
                                    point: {
                                        radius: 1,
                                    },
                                },
                            }}
                        />
                    )}

                    {/* Days Selector */}
                    <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
                        <Select
                            value={days}
                            onChange={(e) => setDays(e.target.value)}
                            sx={{
                                backgroundColor: "#1e1e1e",
                                color: "white",
                                "& .MuiSvgIcon-root": { color: "white" },
                            }}
                        >
                            <MenuItem value={1}>24 Hours</MenuItem>
                            <MenuItem value={7}>7 Days</MenuItem>
                            <MenuItem value={30}>30 Days</MenuItem>
                            <MenuItem value={90}>3 Months</MenuItem>
                            <MenuItem value={365}>1 Year</MenuItem>
                        </Select>
                    </Box>
                </Box>
            </Box>
        </Container>
    );
};

export default CoinPage;
