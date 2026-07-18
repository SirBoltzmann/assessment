import { record } from "zod";
import api from "./api";

// GET RECORDS
export const getRecords = async () => {
    try {
        const response = await api.get("/records");
        console.log(response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

// GET RECORDS BY ID
export const getRecordById = async (id) => {
    try {
        const response = await api.get(`/records/${id}`);
        console.log(response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

// CREATE RECORD
export const createRecord = async (data) => {
    try {
        const records = await getRecords();

        // Validar email duplicado...
        const emailExists = records.some(
            (record) => record.email === data.email
        );

        if (emailExists) {
            throw {
                status: 409,
                message: "Conflict",
                errors: {
                    email: "A record with this email already exists."
                }
            };
        }

        // Validar docmento duplicado
        const documentExists = records.some(
            (record) => record.document === data.document
        );

        if (documentExists) {
            throw {
                status: 409,
                message: "Conflict",
                errors: {
                    email: "A record with this document already exists."
                }
            };
        }

        // Añadir CreatedAt automáticamente
        const newRecord = {
            ...data,
            createdAt: new Date()
                .toISOString()
                .split("T")[0],
        };

        const response = await api.post(
            "/records",
            newRecord,
        );

        return response.data;
    } catch (error) {
        throw error;
    }
};


// UPDATE RECORD
export const updateRecord = async (id, data) => {
    try {
        const response = await api.put(
            `/records/${id}`,
            data
        );

        return response.data;
    } catch (error) {
        throw error;
    }
};


// UPDATE ONLY THE STATUS
export const updateRecordStatus = async (id, status) => {
    try {
        const response = await api.patch( /* axios.patch sirve para hacer actualizaciones parciales a los datos */
            `/records/${id}`,
            {
                status,
            }
        );

        return response.data;
    } catch (error) {
        throw error;
    }
};


// DELETE RECORD
export const deleteRecord = async (id) => {
    try {
        await api.delete(`/records/${id}`);
    } catch (error) {
        throw error;
    }
};