import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllTutorsForAdmin, adminUpdateTutorStatus } from '../../store/slices/tutorSlice';
import { Box, Typography, Chip, Button, Stack } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const TutorManagementPage = () => {
    const dispatch = useDispatch();
    const { tutors, status } = useSelector((state) => state.tutors.adminTutorList);

    useEffect(() => {
        // Fetch tutors only if the list hasn't been loaded yet to avoid extra calls
        if (status === 'idle') {
            dispatch(fetchAllTutorsForAdmin());
        }
    }, [dispatch, status]);

    const handleUpdateStatus = (tutorId, newStatus) => {
        dispatch(adminUpdateTutorStatus({ tutorId, newStatus }));
    };

    const getStatusChipColor = (status) => {
        switch (status) {
            case 'verified': return 'success';
            case 'pending_verification': return 'warning';
            case 'rejected': return 'error';
            default: return 'default';
        }
    };

    const columns = [
        { field: 'fullName', headerName: 'Full Name', width: 200 },
        { field: 'email', headerName: 'Email', width: 250 },
        { 
            field: 'status', 
            headerName: 'Verification Status', 
            width: 180,
            renderCell: (params) => (
                <Chip 
                    label={params.row.status?.replace('_', ' ') || ''} 
                    color={getStatusChipColor(params.row.status)}
                    size="small"
                    sx={{ textTransform: 'capitalize' }}
                />
            )
        },
        { field: 'tier', headerName: 'Tier', width: 120 },
        { 
            field: 'subjects', 
            headerName: 'Subjects', 
            width: 250, 
            valueGetter: (params) => params.row.subjects?.join(', ') || '' 
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 200,
            sortable: false,
            renderCell: (params) => {
                // Render Approve/Reject buttons only for tutors with 'pending_verification' status
                if (params.row.status === 'pending_verification') {
                    return (
                        <Stack direction="row" spacing={1}>
                            <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={() => handleUpdateStatus(params.row.$id, 'verified')}
                            >
                                Approve
                            </Button>
                            <Button
                                variant="contained"
                                color="error"
                                size="small"
                                onClick={() => handleUpdateStatus(params.row.$id, 'rejected')}
                            >
                                Reject
                            </Button>
                        </Stack>
                    );
                }
                return null; // Return nothing if status is not pending
            }
        }
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Tutor Management
            </Typography>
            <Box sx={{ height: 600, width: '100%' }}>
                <DataGrid
                    rows={tutors}
                    columns={columns}
                    getRowId={(row) => row.$id} // Use the Appwrite document ID as the unique row ID
                    loading={status === 'loading'}
                    sx={{
                        backgroundColor: '#fff',
                        '& .MuiDataGrid-cell:hover': {
                            color: 'primary.main',
                        },
                    }}
                />
            </Box>
        </Box>
    );
};

export default TutorManagementPage;