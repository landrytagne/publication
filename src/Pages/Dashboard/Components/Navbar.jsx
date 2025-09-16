import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import Avatar from "@mui/material/Avatar";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null); // État pour gérer le menu déroulant
  const [profileImage, setProfileImage] = React.useState(null); // Stocke l'image de profil
  const fileInputRef = React.useRef(null); // Référence pour l'input file
  const navigate = useNavigate();

  // Ouvrir le menu
  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // Fermer le menu
  const handleClose = () => {
    setAnchorEl(null);
  };

  // Gestion de la déconnexion
  const handleLogout = () => {
    localStorage.removeItem("utilisateur");
    navigate("/Connexion"); // Redirige vers la page de connexion
  };

  // Déclencher l'input file
  const handleFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
    handleClose(); // Ferme le menu
  };

  // Récupérer l'image importée
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL); // Affiche l'image sélectionnée
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          {/* Bouton menu hamburger */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          {/* Titre */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Tland Social Network
          </Typography>

          {/* Icône de profil */}
          <div>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
            >
              {profileImage ? (
                <Avatar src={profileImage} alt="Profile" />
              ) : (
                <AccountCircle />
              )}
            </IconButton>

            {/* Menu déroulant */}
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleFileClick}>Importer une photo</MenuItem>
              <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
            </Menu>
          </div>

          {/* Input file caché */}
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            ref={fileInputRef}
            onChange={handleFileChange}
          />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
