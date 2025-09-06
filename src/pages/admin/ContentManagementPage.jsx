import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStudyMaterials, createStudyMaterial, deleteStudyMaterial } from '../../store/slices/studyMaterialSlice';
import { storageApi } from '../../api/storage';
import { Box, Typography, Grid, Paper, TextField, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Download as DownloadIcon, Delete as DeleteIcon } from '@mui/icons-material';

const ContentManagementPage = () => {
    const dispatch = useDispatch();
    const { materials, status } = useSelector((state) => state.studyMaterials);
    const [formData, setFormData] = useState({ title: '', description: '', subject: '', class: '' });
    const [file, setFile] = useState(null);
    const [formError, setFormError] = useState('');

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchStudyMaterials());
        }
    }, [dispatch, status]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!file) {
            setFormError('A file is required to create a new material.');
            return;
        }
        setFormError('');
        dispatch(createStudyMaterial({ materialData: formData, file }));
        // Reset form
        setFormData({ title: '', description: '', subject: '', class: '' });
        e.target.reset(); // Resets the file input
    };

    const handleDelete = (materialId) => {
        if (window.confirm('Are you sure you want to delete this material?')) {
            dispatch(deleteStudyMaterial(materialId));
        }
    };
    
    const handleDownload = (fileId) => {
        const url = storageApi.getFilePreview(fileId);
        window.open(url, '_blank');
    };

    const columns = [
        { field: 'title', headerName: 'Title', width: 250 },
        { field: 'subject', headerName: 'Subject', width: 150 },
        { field: 'class', headerName: 'Class', width: 100 },
        { field: '$createdAt', headerName: 'Upload Date', width: 180, valueGetter: (params) => new Date(params.row.$createdAt).toLocaleDateString('en-IN') },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            sortable: false,
            renderCell: (params) => (
                <Box>
                    <IconButton color="primary" onClick={() => handleDownload(params.row.fileId)}><DownloadIcon /></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(params.row.$id)}><DeleteIcon /></IconButton>
                </Box>
            )
        }
    ];

    return (
        <Box>
            <Grid container spacing={3}>
                {/* Form for adding new material */}
                <Grid item xs={12} md={4}>
                    <Typography variant="h5" gutterBottom>Add New Material</Typography>
                    <Paper sx={{ p: 2 }}>
                        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
                            <TextField margin="normal" required fullWidth label="Title" name="title" onChange={handleInputChange} />
                            <TextField margin="normal" fullWidth label="Description" name="description" multiline rows={3} onChange={handleInputChange} />
                            <TextField margin="normal" required fullWidth label="Subject" name="subject" onChange={handleInputChange} />
                            <TextField margin="normal" required fullWidth label="Class" name="class" onChange={handleInputChange} />
                            <Button variant="contained" component="label" fullWidth sx={{ mt: 2, mb: 2 }}>
                                Upload File
                                <input type="file" hidden required onChange={handleFileChange} />
                            </Button>
                             {file && <Typography variant="caption">{file.name}</Typography>}
                            {formError && <Typography color="error" variant="body2">{formError}</Typography>}
                            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>Create Material</Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Table of existing materials */}
                <Grid item xs={12} md={8}>
                    <Typography variant="h5" gutterBottom>Existing Materials</Typography>
                    <Box sx={{ height: 600, width: '100%' }}>
                        <DataGrid
                            rows={materials}
                            columns={columns}
                            getRowId={(row) => row.$id}
                            loading={status === 'loading'}
                            sx={{ backgroundColor: '#fff' }}
                        />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ContentManagementPage;