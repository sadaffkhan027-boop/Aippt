import api from './axiosInstance';

const authHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

/** Save a generated presentation to the user's account */
export const savePresentation = async ({ topic, tone, slideCount, slides }) => {
    const res = await api.post('/api/presentations/save', { topic, tone, slideCount, slides }, {
        headers: authHeaders(),
    });
    return res.data;
};

/** Get all presentations saved by the current user */
export const getMyPresentations = async () => {
    const res = await api.get('/api/presentations/mine', {
        headers: authHeaders(),
    });
    return res.data;
};

/** Get a single presentation by ID */
export const getPresentationById = async (id) => {
    const res = await api.get(`/api/presentations/${id}`, {
        headers: authHeaders(),
    });
    return res.data;
};

/** Delete a saved presentation */
export const deletePresentation = async (id) => {
    const res = await api.delete(`/api/presentations/${id}`, {
        headers: authHeaders(),
    });
    return res.data;
};
