import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import { useFormik } from "formik";
import { object, string } from "yup";

const AuthorCreateForm = ({ createCallback }) => {

    const validationSchema = object({
        name: string()
            .required("Обов'язкове поле")
            .max(100, "Максимум 100 символів"),
    });

    const formik = useFormik({
        initialValues: { name: "" },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            createCallback(values);
            resetForm();
        }
    });

    return (
        <Box sx={{ maxWidth: 400, margin: "50px auto" }}>
            <Card sx={{ p: 3 }}>
                <Typography variant="h5">Додати автора</Typography>

                <form onSubmit={formik.handleSubmit}>
                    <TextField
                        fullWidth
                        name="name"
                        label="Імʼя автора"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.name && !!formik.errors.name}
                        helperText={formik.touched.name && formik.errors.name}
                        sx={{ my: 2 }}
                    />

                    <Button type="submit" fullWidth variant="contained" color="error">
                        Додати
                    </Button>
                </form>
            </Card>
        </Box>
    );
};

export default AuthorCreateForm;
