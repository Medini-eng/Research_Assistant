import Chatbot from "https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js";

Chatbot.init({
    chatflowid: "5271256a-b54a-443a-b1c6-6b1b007616ea",
    apiHost: "https://cloud.flowiseai.com",

    chatflowConfig: {},

    theme: {
        button: {
            backgroundColor: "#1976d2",
            right: 20,
            bottom: 20,
            size: 50
        },

        chatWindow: {
            welcomeMessage:
                "Hello 👋 I am your Research Assistant. How can I help you today? with your research joureny...!",

            backgroundColor: "#ffffff",

            botMessage: {
                backgroundColor: "#f7f8ff"
            },

            userMessage: {
                backgroundColor: "#1976d2"
            }
        }
    }
});
