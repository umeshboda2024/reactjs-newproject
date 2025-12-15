import React from "react";
import "./Home.css";
import Box from "@mui/material/Box";
import Slider from "react-slick";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Container from "@mui/material/Container";
import CountUp from "react-countup";
import Button from "@mui/material/Button";
import myimage from "../images/myimage.jpg";

function Home() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,

    autoplaySpeed: 3000,
    arrows: true,
  };
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles("dark", {
      backgroundColor: "#1A2027",
    }),
  }));

  return (
    <>
      <Box sx={{ maxWidth: "100%", overflow: "hidden" }}>
        <Slider {...settings}>
          <Box className="slide">
            <img
              src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/banner-01.jpg"
              alt="Villa Banner 1"
              style={{ width: "100%", height: "auto" }}
            />
            <Box className="slide-text">
              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  textTransform: "capitalize",
                  backgroundColor: "#fff",
                  color: "black",
                  width: "50%",
                  padding: "3px 9px",
                }}
              >
                Toronto, Canada
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: "bold",
                  lineHeight: 1.2,
                  mb: 3,
                  textTransform: "uppercase",
                }}
              >
                Hurry! <br />
                Get the <br />
                best villa <br />
                for you
              </Typography>
            </Box>
          </Box>
          <Box className="slide">
            <img
              src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/banner-02.jpg"
              alt="Villa Banner 2"
              style={{ width: "100%", height: "auto" }}
            />
            <Box className="slide-text">
              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  textTransform: "capitalize",
                  backgroundColor: "#fff",
                  color: "black",
                  width: "60%",
                  padding: "3px 9px",
                }}
              >
                melbourne, australia
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: "bold",
                  lineHeight: 1.2,
                  mb: 3,
                  textTransform: "uppercase",
                }}
              >
                be quick! <br />
                Get the <br />
                best villa <br />
                in town
              </Typography>
            </Box>
          </Box>
          <Box className="slide">
            <img
              src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/banner-03.jpg"
              alt="Villa Banner 3"
              style={{ width: "100%", height: "auto" }}
            />
            <Box className="slide-text">
              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  textTransform: "capitalize",
                  backgroundColor: "#fff",
                  color: "black",
                  width: "50%",
                  padding: "3px 9px",
                }}
              >
                miami,south florida
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: "bold",
                  lineHeight: 1.2,
                  mb: 3,
                  textTransform: "uppercase",
                }}
              >
                act now! <br />
                Get the <br />
                highest <br />
                level <br />
                penthouse
              </Typography>
            </Box>
          </Box>
        </Slider>
      </Box>
      <Box margin={5}>
        <Container>
          <Grid container spacing={2}>
            <Grid size={4}>
              <img
                src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/featured.jpg"
                alt=""
              />
            </Grid>
            <Grid size={5}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    textTransform: "uppercase",
                    backgroundColor: "#fff",
                    color: "#ee626b",
                    width: "50%",
                    padding: "3px 9px",
                  }}
                >
                  |featured
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: "bold",
                    lineHeight: 1.2,
                    mb: 3,
                    width: "70%",
                    textTransform: "capitalize",
                  }}
                >
                  best appartment & sea view
                </Typography>
                <Box marginTop={4}>
                  <Accordion>
                    <AccordionSummary
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <Typography component="span">
                        Best useful links?
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        Get the best villa website template in HTML CSS and
                        Bootstrap for your business. TemplateMo provides you the
                        best free CSS templates in the world. Please tell your
                        friends about it.
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                  <Accordion>
                    <AccordionSummary
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <Typography component="span">
                        How does this work?
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        Dolor almesit amet, consectetur adipiscing elit, sed
                        doesn't eiusmod tempor incididunt ut labore consectetur
                        adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                  <Accordion>
                    <AccordionSummary
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <Typography component="span">
                        why is villa agency the best?
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        Dolor almesit amet, consectetur adipiscing elit, sed
                        doesn't eiusmod tempor incididunt ut labore consectetur
                        adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              </Box>
            </Grid>
            <Grid size={3}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                }}
              >
                <List
                  sx={{
                    alignItems: "center",
                    padding: "35px 30px",
                    borderRadius: 2,
                    boxShadow: 3,
                  }}
                >
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "35px",
                      paddingBottom: "35px",
                    }}
                  >
                    <img
                      src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/info-icon-01.png"
                      alt=""
                    />
                    <Box ml={2}>
                      <Typography variant="h6">250 m2</Typography>
                      <Typography variant="body2">Total Flat Space</Typography>
                    </Box>
                  </ListItem>
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "35px",
                      paddingBottom: "35px",
                    }}
                  >
                    <img
                      src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/info-icon-02.png"
                      alt=""
                    />
                    <Box ml={2}>
                      <Typography variant="h6">Contract</Typography>
                      <Typography variant="body2">Contract Ready</Typography>
                    </Box>
                  </ListItem>

                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "35px",
                      paddingBottom: "35px",
                    }}
                  >
                    <img
                      src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/info-icon-03.png"
                      alt=""
                    />
                    <Box ml={2}>
                      <Typography variant="h6">250 m2</Typography>
                      <Typography variant="body2">Total Flat Space</Typography>
                    </Box>
                  </ListItem>
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "35px",
                      paddingBottom: "35px",
                    }}
                  >
                    <img
                      src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/info-icon-04.png"
                      alt=""
                    />
                    <Box ml={2}>
                      <Typography variant="h6">Contract</Typography>
                      <Typography variant="body2">Contract Ready</Typography>
                    </Box>
                  </ListItem>
                </List>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box className="video-content">
        <Box>
          <img
            src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/video-bg.jpg"
            alt=""
            style={{ width: "100%" }}
          />
          <Box className="text-content">
            <Typography variant="h6" sx={{ color: "rgb(238,98,107)" }}>
              | Video View
            </Typography>
            <Typography
              variant="h3"
              sx={{ width: "50%", color: "rgb(255,255,255)" }}
            >
              Get Closer View & Different Feeling
            </Typography>
          </Box>
        </Box>
        <Box>
          <Box>
            <Box className="video-content1">
              <Container>
                <Grid container spacing={2}>
                  <Grid size={10}>
                    <Box>
                      <img
                        src="https://templatemo.com/templates/templatemo_591_villa_agency/assets/images/video-frame.jpg"
                        alt=""
                        style={{ borderRadius: "10px", width: "100%" }}
                      />
                    </Box>
                  </Grid>
                </Grid>
                <Grid container spacing={4} sx={{ mt: 6, textAlign: "center" }}>
                  <Grid size={3.3}>
                    <Box
                      sx={{
                        backgroundColor: "#ffeaea",
                        p: 1,
                        borderRadius: "12px",
                        position: "relative",
                        minHeight: 5,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: "50%",
                          backgroundColor: "#ff5722",
                          position: "absolute",
                          top: -15,
                          right:0,
                          transform: "translateX(40%)",
                        }}
                      />
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: "bold",
                          color: "#e74c3c",

                          marginRight: "25px",
                        }}
                      >
                        <CountUp end={34} duration={3} />
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: "500" }}>
                        Buildings <br /> Finished Now
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid size={3.3}>
                    <Box
                      sx={{
                        backgroundColor: "#ffeaea",
                        p: 1,
                        borderRadius: "12px",
                        position: "relative",
                        minHeight: 5,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: "50%",
                          backgroundColor: "#ff5722",
                          position: "absolute",
                          top: -15,
                          right:0,
                          transform: "translateX(40%)",
                        }}
                      />
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: "bold",
                          color: "#e74c3c",
                          marginRight: "25px",
                        }}
                      >
                        12
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: "500" }}>
                        Years <br /> Experience
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid size={3.3}>
                    <Box
                      sx={{
                        backgroundColor: "#ffeaea",
                        p: 1,
                        borderRadius: "12px",
                        position: "relative",
                        minHeight: 5,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: "50%",
                          backgroundColor: "#ff5722",
                          position: "absolute",
                          top: -15,
                          right:0,
                          transform: "translateX(40%)",
                        }}
                      />
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: "bold",
                          color: "#e74c3c",
                          marginRight: "25px",
                        }}
                      >
                        24
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: "500" }}>
                        Awards <br /> Won 2023
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Container>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ mt: 25, textAlign: "left", width: "100%" }}>
        <Container>
          <Grid container spacing={2}>
            <Grid size={4}>
              <Typography
                variant="h6"
                sx={{
                  color: "#ee626b",
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  mb: 1,
                }}
              >
                | Best Deal
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  mb: 4,
                  fontSize: "40px",
                }}
              >
                Find Your Best Deal Right Now!
              </Typography>
            </Grid>
            <Grid
              size={8}
              rowGap={2}
              display={"flex"}
              justifyContent={"flex-end"}
              alignItems={"center"}
            >
              <Box sx={{ marginTop: 5, display: "flex", gap: 2, fontSize: 5 }}>
                <Button
                  sx={{
                    border: "2px solid black",
                    backgroundColor: "black",
                    color: "white",
                    px: 4,
                    py: 2,
                    fontSize: "16px",
                  }}
                >
                  Appartment
                </Button>
                <Button
                  sx={{
                    border: "2px solid black",
                    backgroundColor: "black",
                    color: "white",
                    px: 2,
                    py: 2,
                    fontSize: "16px",
                  }}
                >
                  Villa House
                </Button>
                <Button
                  sx={{
                    border: "2px solid black",
                    backgroundColor: "black",
                    color: "white",
                    px: 2,
                    py: 2,
                    fontSize: "16px",
                  }}
                >
                  Penthouse
                </Button>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={5} alignItems="flex-start">
            <Grid size={3.2}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <List
                  sx={{
                    padding: "10px 0px ",
                    borderRadius: 2,
                    boxShadow: 3,
                    width: "100%",
                  }}
                >
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "10px",
                      paddingBottom: "20px",
                    }}
                  >
                    <Box
                      display={"flex"}
                      gap={2}
                      justifyContent={"space-evenly"}
                    >
                      <Typography variant="h6" color="#aaa">
                        Total Flat Space
                      </Typography>
                      <Typography variant="h5">185 m2</Typography>
                    </Box>
                  </ListItem>
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "10px",
                      paddingBottom: "20px",
                    }}
                  >
                    <Box
                      ml={2}
                      display={"flex"}
                      gap={2}
                      justifyContent={"space-evenly"}
                    >
                      <Typography variant="h6" color="#aaa">
                        Floor number
                      </Typography>
                      <Typography variant="h5">26th</Typography>
                    </Box>
                  </ListItem>

                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "10px",
                      paddingBottom: "20px",
                    }}
                  >
                    <Box  display={"flex"} gap={2}>
                      <Typography variant="h6" color="#aaa">
                        Number of rooms
                      </Typography>
                      <Typography variant="h5">4</Typography>
                    </Box>
                  </ListItem>
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "10px",
                      paddingBottom: "20px"
                    }}
                  >
                    <Box  display={"flex"} gap={2}>
                      <Typography variant="h6" color="#aaa">
                        Packing Available
                      </Typography>
                      <Typography variant="h5">Yes</Typography>
                    </Box>
                  </ListItem>
                  <ListItem
                    sx={{
                      borderBottom: "1px solid #eee",
                      marginBottom: "10px",
                      paddingBottom: "20px",
                    }}
                  >
                    <Box display={"flex"} gap={2}>
                      <Typography variant="h6" color="#aaa">
                        Payment Process
                      </Typography>
                      <Typography variant="h5">Bank</Typography>
                    </Box>
                  </ListItem>
                </List>
              </Box>
            </Grid>
            <Grid size={5.8}>
              <Box
                component="img"
                src={myimage}
                alt="myimage"
                sx={{
                  width: "100%",
                  height: "auto",
                  borderRadius: 2,
                }}
              />
            </Grid>
            <Grid size={3}>
              <Typography variant="body2">Extra Info About Property</Typography>
              <Typography variant="body2" sx={{marginTop:"15px"}}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, do
                eiusmod tempor pack incididunt ut labore et dolore magna aliqua
                quised ipsum suspendisse.
              </Typography>
              <Typography variant="body2" sx={{marginTop:"15px"}}>
                When you need free CSS templates, you can simply type TemplateMo
                in any search engine website. In addition, you can type
                TemplateMo Portfolio, TemplateMo One Page Layouts, etc.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Box sx={
        {marginTop:"50px"}
      }>
        <Box sx={{
          textAlign:'center'
        }}>
          <Typography variant="h6">| Properties</Typography>
          <Typography variant="h4" sx={{width:"30% ",}}>We Provide The Best Property You Like</Typography>
        </Box>
      </Box>
    </>
  );
}


export default Home;