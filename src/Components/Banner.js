import React from 'react';
import { Container, Typography, Box } from "@mui/material";
import Carousel from "./Carousel";

const Banner = () => {
    return (
        <Box
            sx={{
                backgroundImage: "url(./banner2.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <Container
                sx={{
                    height: 400,
                    display: "flex",
                    flexDirection: "column",
                    paddingTop: 3,
                    justifyContent: "space-around",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        height: "40%",
                        flexDirection: "column",
                        justifyContent: "center",
                        textAlign: "center",
                    }}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: "bold",
                            marginBottom: 2,
                            fontFamily: 'Roboto',
                        }}
                    >
                        Crypto Dashboard
                    </Typography>
                    <Typography
                        variant="subtitle2"
                        sx={{
                            color: "darkgrey",
                            textTransform: "capitalize",
                            fontFamily: 'Roboto',
                        }}
                    >
                        Get all the info regarding your favorite Crypto Currency
                    </Typography>
                </Box>
                <Carousel/>
            </Container>
        </Box>
    );
};

export default Banner;