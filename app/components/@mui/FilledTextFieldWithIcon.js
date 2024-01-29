import { FilledInput, FormControl, InputLabel } from "@mui/material";

const FilledTextFieldWithIcon = (props) => {
	const { sx, fullWidth, ...left } = props;
	return (
		<FormControl variant="filled" fullWidth>
			<InputLabel htmlFor="filled-adornment-password">{props.label}</InputLabel>
			<FilledInput
				id="filled-adornment-password"
				sx={{
					backgroundColor: "#fff",
					border: "1px #E5E7EB solid",
					borderRadius: "5px",
					"&:before": {
						border: "none",
					},
					"> input": {
						fontSize: { mobileXS: "0.8rem", tabletL: "1rem" },
					},
					...sx,
				}}
				{...left}
			/>
		</FormControl>
	);
};

export default FilledTextFieldWithIcon;
