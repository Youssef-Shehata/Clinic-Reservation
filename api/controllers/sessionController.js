import sessionService from '../services/sessionService.js';

const sessionController = {
    listSessions: async (req, res) => {
        try {
            const sessions= await sessionService.getAllSessions();
            res.status(201).json(sessions);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    addSession: async (req, res) => {
        try {
            const sessionData= req.body;
            const newSession= await sessionService.insertSession(sessionData);
            res.status(201).json(newSession);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    listTodaysSessions :async (req, res) => {
        try {
            const sessionData= req.params;
            const sessions= await sessionService.getTodaysSessions(sessionData);

            console.log(sessions)
            res.status(201).json(sessions);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

}
export default sessionController;

