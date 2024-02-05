"use client";
import { useState } from "react";
import { useRouter } from "next/navigation"; // Updated import
import axios from "axios";
import {
	Box,
	Button,
	Stack,
	TextField,
	Typography,
	IconButton,
	InputAdornment,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function page({ params }) {
	const { userId, token } = params;
	const [isLoading, setIsLoading] = useState(false);
	const [formData, setFormData] = useState({
		password: "",
		confirmPassword: "",
		showPassword: false,
	});

	const router = useRouter();

	const handleChange = (prop) => (event) => {
		setFormData({ ...formData, [prop]: event.target.value });
	};

	const handleTogglePasswordVisibility = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};

	const handleSubmit = async () => {
		try {
			setIsLoading(true);

			if (formData.password !== formData.confirmPassword) {
				setIsLoading(false);
				alert("Passwords do not match");
				return;
			}

			const response = await axios.post(
				"/auth/edit-password",
				{
					userId,
					password: formData.password,
				},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			console.log(response.data);

			setIsLoading(false);
			alert("Your password has been changed");
			router.replace("/");
		} catch (error) {
			setIsLoading(false);
			alert(error.response.data.message || "Something went wrong");
			console.error(error);
		}
	};

	return (
		<Stack
			sx={{
				alignItems: "center",
				justifyContent: "center",
				height: "100vh",
				bgcolor: "background.dark",
			}}
		>
			<Box
				component="img"
				src="/logo.png"
				sx={{
					height: {
						mobileXS: "5rem",
					},
					width: {
						mobileXS: "100%",
						mobileL: "70%",
						tabletS: "70%",
						tablet: "12rem",
					},
					objectFit: "cover",
				}}
			/>
			<Typography variant="h5">Change password for dutchkar account</Typography>

			<TextField
				label="Password"
				variant="outlined"
				type={formData.showPassword ? "text" : "password"}
				value={formData.password}
				onChange={handleChange("password")}
				margin="normal"
				fullWidth
				InputProps={{
					endAdornment: (
						<InputAdornment position="end">
							<IconButton onClick={handleTogglePasswordVisibility}>
								{formData.showPassword ? (
									<VisibilityOffIcon style={{ color: "#fff" }} />
								) : (
									<VisibilityIcon style={{ color: "#fff" }} />
								)}
							</IconButton>
						</InputAdornment>
					),
				}}
				sx={{
					"* input": {
						color: "#fff",
					},
					"* fieldset": {
						borderColor: "background.grey",
					},
				}}
			/>

			<TextField
				label="Confirm Password"
				variant="outlined"
				type={formData.showPassword ? "text" : "password"}
				value={formData.confirmPassword}
				onChange={handleChange("confirmPassword")}
				margin="normal"
				fullWidth
				InputProps={{
					endAdornment: (
						<InputAdornment position="end">
							<IconButton onClick={handleTogglePasswordVisibility}>
								{formData.showPassword ? (
									<VisibilityOffIcon style={{ color: "#fff" }} />
								) : (
									<VisibilityIcon style={{ color: "#fff" }} />
								)}
							</IconButton>
						</InputAdornment>
					),
				}}
				sx={{
					"* input": {
						color: "#fff",
					},
					"* fieldset": {
						borderColor: "background.grey",
					},
				}}
			/>

			<Button
				sx={{ borderRadius: 0, textTransform: "capitalize", my: 2 }}
				variant="contained"
				color="primary"
				onClick={handleSubmit}
				disabled={isLoading}
			>
				Change Password
			</Button>
		</Stack>
	);
}
