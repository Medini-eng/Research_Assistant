import Chatbot from "https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js";

Chatbot.init({
    chatflowid: "f35949e6-c28b-4a30-bb4a-a3ab18db5be8",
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
