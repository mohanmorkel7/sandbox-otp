import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import TableHeader from './table-header';
import React from 'react';


const KeyTable = () => {




    return (
        <>
        <TableHeader/>

            <TableContainer className='border border-black border-opacity-20 border-solid rounded-lg bg-graytwolight'>
                <Table>

                    <TableHead className='bg-bluebglight2'>
                        <TableRow>
                            <TableCell className='font-bold'>Sr.No</TableCell>
                            <TableCell className='font-bold'>Key ID</TableCell>
                            <TableCell className='font-bold'>Date of Generation</TableCell>
                            <TableCell className='font-bold'>Date of Expiry</TableCell>
                            <TableCell className='font-bold'>Type</TableCell>
                            <TableCell className='font-bold'>Status</TableCell>
                            <TableCell className='font-bold'>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        <TableRow>
                            <TableCell>1</TableCell>
                            <TableCell>f643h</TableCell>
                            <TableCell>28/04/2024</TableCell>
                            <TableCell>31/04/2024</TableCell>
                            <TableCell>Api Key</TableCell>
                            <TableCell>Active</TableCell>
                            <TableCell>0</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>1</TableCell>
                            <TableCell>f643h</TableCell>
                            <TableCell>28/04/2024</TableCell>
                            <TableCell>31/04/2024</TableCell>
                            <TableCell>Api Key</TableCell>
                            <TableCell>Active</TableCell>
                            <TableCell>0</TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>1</TableCell>
                            <TableCell>f643h</TableCell>
                            <TableCell>28/04/2024</TableCell>
                            <TableCell>31/04/2024</TableCell>
                            <TableCell>Api Key</TableCell>
                            <TableCell>Active</TableCell>
                            <TableCell>0</TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>1</TableCell>
                            <TableCell>f643h</TableCell>
                            <TableCell>28/04/2024</TableCell>
                            <TableCell>31/04/2024</TableCell>
                            <TableCell>Api Key</TableCell>
                            <TableCell>Active</TableCell>
                            <TableCell>0</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>


        </>
    );
}

export default KeyTable;
