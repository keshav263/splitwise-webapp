"use client";
import {
	Box,
	Button,
	IconButton,
	InputAdornment,
	Stack,
	TextField,
	Typography,
} from "@mui/material";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useRouter } from "next/navigation";
import CryptoJS from "crypto-js";
export default function page({ params }) {
	const [isLoading, setIsLoading] = useState(false);
	const [groupDetails, setGroupDetails] = useState({ name: "" });
	const [decryptedGroupId, setDecryptedGroupId] = useState("");
	const { groupId } = params;
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phoneNumber: "",
		password: "",
		showPassword: false,
	});
	const router = useRouter();
	const getGroupDetails = async () => {
		try {
			setIsLoading(true);
			const response = await axios.get(
				`/group/get-group-details/${decryptedGroupId}`
			);
			if (response.data.success) {
				setGroupDetails(response.data.group);
			}
			setIsLoading(false);
		} catch (error) {
			setIsLoading(false);
			alert("Something went wrong");
		}
	};

	const handleChange = (prop) => (event) => {
		setFormData({ ...formData, [prop]: event.target.value });
	};

	const handleTogglePasswordVisibility = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};
	const handleSubmit = async () => {
		try {
			setIsLoading(true);
			const response = await axios.post("/auth/signup", {
				email: formData.email,
				password: formData.password,
				name: formData.name,
				phoneNumber: formData.phoneNumber,
			});
			console.log(response.data);

			const newResponse = await axios.post("/group/add-member", {
				groupdId: decryptedGroupId,
				userId: response.data.user._id,
			});

			console.log(newResponse.data);

			setIsLoading(false);
			alert("You are added to the group");

			router.replace("/");
		} catch (error) {
			setIsLoading(false);
			alert(error.response.data.message || "Something went wrong");
			console.log(error);
		}
	};

	useEffect(() => {
		// find coupon from allCoupons
		const decodedUrl = decodeURIComponent(groupId);
		console.log({ decodedUrl });
		const encryptedPayload = decodedUrl.replace(/\s/g, "+");
		console.log({ encryptedPayload });
		const decryptedBytes = CryptoJS.AES.decrypt(encryptedPayload, "breath.263");

		const decryptedPayload = decryptedBytes.toString(CryptoJS.enc.Utf8);
		console.log({ decryptedPayload });
		setDecryptedGroupId(decryptedPayload);
	}, []);

	useEffect(() => {
		if (decryptedGroupId) {
			getGroupDetails();
		}
	}, [decryptedGroupId]);

	if (isLoading) {
		return <div>Loading...</div>;
	}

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
			<Typography variant="h5">Welcome to Dutchkar!</Typography>
			<Typography variant="h6" fontSize={{ mobileXS: "0.9rem" }}>
				Join {groupDetails.name}
			</Typography>

			<Box
				sx={{
					mx: {
						mobileXS: "1rem",
					},
				}}
			>
				<TextField
					label="Full Name"
					variant="outlined"
					value={formData.name}
					onChange={handleChange("name")}
					margin="normal"
					fullWidth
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
					label="Email"
					variant="outlined"
					value={formData.email}
					onChange={handleChange("email")}
					margin="normal"
					fullWidth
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
					label="Phone Number"
					variant="outlined"
					value={formData.phoneNumber}
					onChange={handleChange("phoneNumber")}
					margin="normal"
					fullWidth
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
				<Typography variant="body2">
					Already have a Dutchkar account?{" "}
					<Typography
						variant="body2"
						component="a"
						color="primary.main"
						href={`/${groupId}/login/add-member`}
					>
						Click here
					</Typography>
				</Typography>
			</Box>

			<Button
				sx={{ borderRadius: 0, textTransform: "capitalize", my: 2 }}
				variant="contained"
				color="primary"
				onClick={handleSubmit}
			>
				Submit
			</Button>
		</Stack>
	);
}
