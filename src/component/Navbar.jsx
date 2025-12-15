import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const pages = ["Home", "Properties", "property Details", "contact us"];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <div>
      <AppBar position="static" color="white">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="#app-bar-with-responsive-menu"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
                fontSize: "35px",
                textTransform:"uppercase"
              }}
            >
              Villa
            </Typography>
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex", justifyContent: "center" },
              }}
            >
              {pages.map((page) => (
                <Button
                  key={page}
                  onClick={handleCloseNavMenu}
                  sx={{
                    my: 2,
                    color:'black',
                    display: "block",
                    fontSize: "18px",
                    marginLeft: "15px",
                  }}
                >
                  {page}
                </Button>
              ))}
            </Box>

            <Button
              variant="contained"
              href="#"
              sx={{
                backgroundColor: "black",
                color: "white",
                borderRadius: "50px",
               
                textTransform: "none",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#333",
                },
              }}
              startIcon={
                <Box
                  sx={{
                    backgroundColor: "#f35525", 
                    borderRadius: "50%",
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CalendarTodayIcon sx={{ fontSize: 18, color: "white" }} />
                </Box>
              }
            >
              Schedule a visit
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    </div>
  );
}

export default Navbar;
