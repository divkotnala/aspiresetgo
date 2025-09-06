import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOpenTuitionRequests, matchTutorsToRequest } from '../../store/slices/tuitionRequestSlice'; // 1. Import new action
import { Box, Typography, Button } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const TuitionRequestQueuePage = () => {
    const dispatch = useDispatch();
    const { requests, status } = useSelector((state) => state.tuitionRequests);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchOpenTuitionRequests());
        }
    }, [dispatch, status]);

    // 2. Create the handler function
    const handleMatchTutor = (requestId) => {
        // For the MVP, we use a simple prompt. This can be replaced with a beautiful modal later.
        const tutorIdsInput = window.prompt("Enter comma-separated Tutor IDs to suggest for this request:");

        if (tutorIdsInput) { // Check if the user entered anything
            // Convert the string "id1, id2, id3" into an array ['id1', 'id2', 'id3']
            const tutorIds = tutorIdsInput.split(',').map(id => id.trim());
            dispatch(matchTutorsToRequest({ requestId, tutorIds }));
        }
    };

    const columns = [
        { 
            field: '$createdAt', 
            headerName: 'Date Requested', 
            width: 180,
            valueGetter: (params) => new Date(params.row.$createdAt).toLocaleDateString('en-IN')
        },
        { field: 'studentName', headerName: 'Student Name', width: 150 },
        { field: 'class', headerName: 'Class', width: 100 },
        { field: 'subject', headerName: 'Subject', width: 150 },
        { field: 'location', headerName: 'Location', width: 200 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            sortable: false,
            renderCell: (params) => {
                // 3. Update the button's onClick handler
                return (
                    <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleMatchTutor(params.row.$id)}
                    >
                        Match Tutor
                    </Button>
                );
            }
        }
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Home Tuition Request Queue
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Below is a list of all pending home tuition requests that need a tutor to be assigned.
            </Typography>
            <Box sx={{ height: 600, width: '100%' }}>
                <DataGrid
                    rows={requests}
                    columns={columns}
                    getRowId={(row) => row.$id}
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

export default TuitionRequestQueuePage;