import { Stack, Typography, Box, TextField, Button } from "@mui/material";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Inscription() {
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (data.motDePasse !== data.motDePasseConfirmation) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    const { motDePasseConfirmation, ...userData } = data;

    axios
      .get(
        `http://localhost:3000/utilisateurs?mailUtilisateur=${data.mailUtilisateur}`
      )
      .then((res) => {
        if (res.data.length > 0) {
          toast.error("Un compte existe déjà avec cette adresse mail");
        } else {
          axios
            .post("http://localhost:3000/utilisateurs", userData)
            .then(() => {
              toast.success("Inscription réussie");
              navigate("/Connexion");
            })
            .catch(() =>
              toast.error("Une erreur est survenue lors de l'inscription")
            );
        }
      })
      .catch(() => toast.error("Erreur de communication avec le serveur"));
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
          Inscription
        </Typography>
        <form style={{ marginTop: 4 }} onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="column" gap={2}>
            <TextField
              label="Veuillez saisir votre nom"
              variant="outlined"
              fullWidth
              size="small"
              {...register("nomUtilisateur", {
                required: "Veuillez saisir un nom",
                minLength: {
                  value: 5,
                  message: "Veuillez saisir un nom de plus de 5 caractères",
                },
              })}
              error={!!errors.nomUtilisateur}
              helperText={errors.nomUtilisateur?.message}
            />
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
                  message: "Veuillez saisir une adresse email valide",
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
            <TextField
              label="Veuillez confirmer votre mot de passe"
              variant="outlined"
              fullWidth
              size="small"
              type="password"
              {...register("motDePasseConfirmation", {
                required: "Veuillez confirmer votre mot de passe",
                minLength: {
                  value: 6,
                  message:
                    "Veuillez saisir un mot de passe de plus de 6 caractères",
                },
              })}
              error={!!errors.motDePasseConfirmation}
              helperText={errors.motDePasseConfirmation?.message}
            />
          </Stack>
          <Button
            variant="contained"
            fullWidth
            sx={{ marginTop: 2 }}
            type="submit"
          >
            Inscription
          </Button>
        </form>
      </Box>
    </Stack>
  );
}
