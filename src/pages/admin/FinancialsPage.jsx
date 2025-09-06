import React, 'react';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllPayments } from '../../store/slices/paymentSlice';
import { Box, Typography, Chip, Button } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const FinancialsPage = () => {
    const dispatch = useDispatch();
    const { payments, status } = useSelector((state) => state.payments);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchAllPayments());
        }
    }, [dispatch, status]);

    const getStatusChipColor = (status) => {
        switch (status) {
            case 'paid': return 'success';
            case 'created': return 'warning';
            case 'failed': return 'error';
            default: return 'default';
        }
    };

    const columns = [
        { 
            field: '$createdAt', 
            headerName: 'Date', 
            width: 180,
            valueGetter: (params) => new Date(params.row.$createdAt).toLocaleString('en-IN')
        },
        { field: 'studentId', headerName: 'Student ID', width: 220 },
        { field: 'bookingId', headerName: 'Booking ID', width: 220 },
        { 
            field: 'amount', 
            headerName: 'Amount', 
            width: 120,
            valueFormatter: (params) => `₹${params.value.toLocaleString('en-IN')}`
        },
        { 
            field: 'status', 
            headerName: 'Status', 
            width: 120,
            renderCell: (params) => (
                <Chip 
                    label={params.value}
                    color={getStatusChipColor(params.value)}
                    size="small"
                    sx={{ textTransform: 'capitalize' }}
                />
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            sortable: false,
            renderCell: (params) => {
                // The 'Mark as Paid' button will be made functional later
                // when we create its secure Appwrite Function.
                if (params.row.status !== 'paid') {
                    return (
                        <Button
                            variant="contained"
                            size="small"
                            onClick={() => alert(`Functionality to mark payment ${params.row.$id} as paid is coming next.`)}
                        >
                            Mark as Paid
                        </Button>
                    );
                }
                return null;
            }
        }
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Financial Oversight
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                A complete log of all transactions on the platform.
            </Typography>
            <Box sx={{ height: 600, width: '100%' }}>
                <DataGrid
                    rows={payments}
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

export default FinancialsPage;