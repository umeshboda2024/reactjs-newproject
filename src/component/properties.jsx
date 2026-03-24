import React from "react";
import { Container, Grid, Card, CardMedia, CardContent, Typography, Chip, Box } from "@mui/material";

export default function VillaProperties() {

  const properties = [
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      price: "$2.264.000",
      address: "18 New Street Miami, OR 97219",
      bedrooms: 8,
      bathrooms: 8,
      area: "545m2",
      floor: 3,
      parking: "6 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      price: "$1.180.000",
      address: "54 Mid Street Florida, OR 27001",
      bedrooms: 6,
      bathrooms: 5,
      area: "450m2",
      floor: 3,
      parking: "8 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$1.460.000",
      address: "26 Old Street Miami, OR 38540",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$584.500",
      address: "12 Hope Street Portland, OR 12650",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$1.460.000",
      address: "26 Old Street Miami, OR 38540",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$1.460.000",
      address: "26 Old Street Miami, OR 38540",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$1.460.000",
      address: "26 Old Street Miami, OR 38540",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$1.460.000",
      address: "26 Old Street Miami, OR 38540",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      price: "$1.460.000",
      address: "26 Old Street Miami, OR 38540",
      bedrooms: 5,
      bathrooms: 4,
      area: "225m2",
      floor: 3,
      parking: "10 spots"
    }
  ];

  return (
    <Container sx={{ py: 8 }}>
      {/* Heading */}
      <Typography color="error" textAlign="center" sx={{ mb: 2 }}>
        | PROPERTIES
      </Typography>

      <Typography
        variant="h4"
        textAlign="center"
        fontWeight="bold"
        sx={{ mb: 6 }}
      >
        We Provide The Best Property You Like
      </Typography>

      {/* Cards Section */}
      <Grid container spacing={4}>
        {properties.map((item, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card sx={{ borderRadius: 3 }}>
              <CardMedia
                component="img"
                height="200"
                image={item.image}
              />
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Chip label="Luxury Villa" sx={{ background: "#ffe5dc" }} />
                  <Typography color="error" fontWeight="bold">
                    {item.price}
                  </Typography>
                </Box>

                <Typography variant="h6" fontWeight="bold" fontSize="22px" sx={{ mt: 2 }}>
                  {item.address}
                </Typography>

                <Typography variant="body2" fontSize="18px" sx={{ mt: 2 }}>
                  Bedrooms: <strong> { item.bedrooms} </strong> &nbsp; Bathrooms: <strong>  {item.bathrooms}</strong>
                </Typography>
                <Typography variant="body2" fontSize="18px">
                  Area:<strong>  {item.area}</strong> &nbsp; Floor:<strong>{item.floor}</strong>
                </Typography>
                <Typography variant="body2" fontSize="18px">
                  Parking:<strong> {item.parking} </strong>
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}