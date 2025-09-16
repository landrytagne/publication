import { Stack, Typography, Box, TextField, Button } from "@mui/material";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Connexion() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("utilisateur")) {
      navigate("/");
    }
  }, [navigate]);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    axios
      .get(
        `http://localhost:3000/utilisateurs?mailUtilisateur=${data.mailUtilisateur}&motDePasse=${data.motDePasse}`
      )
      .then((res) => {
        if (res.data.length > 0) {
          localStorage.setItem("utilisateur", JSON.stringify(res.data[0]));
          toast.success("Connexion réussie");
          navigate("/");
        } else {
          toast.error("Email ou mot de passe incorrect");
        }
      })
      .catch(() => toast.error("Erreur de connexion au serveur"));
  };

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      width="100%"
      height="100vh"
      style={{ backgroundColor: "#f5f5f5" }}
    >
      <Box
        width={400}
        sx={{
          backgroundColor: "#fff",
          padding: 3,
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" align="center" gutterBottom>
          Connexion
        </Typography>
        <form style={{ marginTop: 4 }} onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="column" gap={2}>
            <TextField
              label="Veuillez saisir votre adresse mail"
              variant="outlined"
              fullWidth
              size="small"
              type="email"
              {...register("mailUtilisateur", {
                required: "Veuillez saisir votre adresse mail",
                pattern: {
                  value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                  message: "Veuillez saisir une adresse mail valide",
                },
              })}
              error={!!errors.mailUtilisateur}
              helperText={errors.mailUtilisateur?.message}
            />
            <TextField
              label="Veuillez saisir un mot de passe"
              variant="outlined"
              fullWidth
              size="small"
              type="password"
              {...register("motDePasse", {
                required: "Veuillez saisir un mot de passe",
                minLength: {
                  value: 6,
                  message:
                    "Veuillez saisir un mot de passe de plus de 6 caractères",
                },
              })}
              error={!!errors.motDePasse}
              helperText={errors.motDePasse?.message}
            />
          </Stack>
          <Button
            variant="contained"
            fullWidth
            sx={{ marginTop: 2 }}
            type="submit"
          >
            Connexion
          </Button>
          <Typography align="center" sx={{ marginTop: 2 }}>
            Vous n'avez pas de compte ?{" "}
            <Link
              to="/Inscription"
              style={{ textDecoration: "none", color: "primary.main" }}
            >
              Créez-en un ici
            </Link>
          </Typography>
        </form>
      </Box>
    </Stack>
  );
}
