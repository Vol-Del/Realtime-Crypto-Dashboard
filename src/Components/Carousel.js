import React, { useState, useEffect } from 'react';
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import axios from "axios";
import { TrendingCoins, options } from "../config/api";
import { CryptoState } from "../CryptoContext";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

export function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const Carousel = () => {
    const [trending, setTrending] = useState([]);
    const { currency, symbol } = CryptoState();

    useEffect(() => {
        const fetchTrendingCoins = async () => {
            try {
                const { data } = await axios.get(TrendingCoins(currency), options);
                setTrending(data);
            } catch (error) {
                console.error("Error fetching trending coins:", error);
            }
        };

        fetchTrendingCoins();
    }, [currency]);

    const items = trending.map((coin) => {
        const profit = coin.price_change_percentage_24h >= 0;

        return (
            <Link
                key={coin.id}
                to={`/coins/${coin.id}`}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    color: "white",
                    textDecoration: "none",
                    padding: "10px",
                }}
            >
                <img
                    src={coin?.image}
                    alt={coin.name}
                    height="80"
                    style={{ marginBottom: 10 }}
                />
                <span>
                    {coin?.symbol}
                    &nbsp;
                    <span
                        style={{
                            color: profit ? "rgb(14, 203, 129)" : "red",
                            fontWeight: 500,
                        }}
                    >
                        {profit && "+"}
                        {coin?.price_change_percentage_24h?.toFixed(2)}%
                    </span>
                </span>

                <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 500, fontSize: 22 }}
                >
                    {symbol} {numberWithCommas(coin?.current_price.toFixed(2))}
                </Typography>
            </Link>
        );
    });

    return (
        <Box
            sx={{
                height: "50%",
                display: "flex",
                alignItems: "center",
                width: "100%",
            }}
        >
            <AliceCarousel
                mouseTracking
                infinite
                autoPlayInterval={2000}
                animationDuration={1500}
                disableDotsControls
                disableButtonsControls
                responsive={{
                    0: { items: 2 },
                    512: { items: 4 },
                }}
                autoPlay
                items={items}
            />
        </Box>
    );
};

export default Carousel;
