import { Button, FormControl, InputLabel, Menu, MenuItem, Select } from '@mui/material';
import React from 'react';

const TableHeader = () => {
    return (
        <>

            <div className=' flex justify-between align-middle p-2' >
                <div className='flex gap-2 items-center'>
                    <p>Key Type:</p>
                    <FormControl sx={{ m: 1, minWidth: 300 }}>
                        <InputLabel sx={{ zIndex: -100 }} >
                            Api Keys
                        </InputLabel>
                        <Select>

                            <MenuItem value={"api"}>Api</MenuItem>
                            <MenuItem value={"api1"}>Api1</MenuItem>
                            <MenuItem value={"api2"}>Api2</MenuItem>
                        </Select>
                    </FormControl>
                </div>
                <div> <Button className='bg-bluedark text-white px-3 py-2 rounded font-semibold'>Genrate Api Key</Button></div>


            </div>

        </>
    );
}

export default TableHeader;
