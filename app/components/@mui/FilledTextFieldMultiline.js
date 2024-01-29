import { TextField } from "@mui/material";

const FilledTextFieldMultiline = (props) => {
	const { sx, ...left } = props;
	return (
		<TextField
			sx={{
				">div": {
					backgroundColor: "#fff",
					border: "1px #E5E7EB solid",
					borderRadius: "5px",
					"&:before": {
						border: "none",
					},
					"> input": {
						fontSize: { mobileXS: "0.8rem", tabletL: "1rem" },
					},
				},
				...sx,
			}}
			multiline
			rows={3}
			variant="filled"
			{...left}
		/>
	);
};

export default FilledTextFieldMultiline;
