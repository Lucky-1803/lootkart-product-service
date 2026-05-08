const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "product-service",
    brokers: [process.env.KAFKA_BROKER],
    ssl: true,
    sasl: {
        mechanism: "scram-sha-256", 
        username: process.env.KAFKA_USERNAME,
        password: process.env.KAFKA_PASSWORD,
    },
});

const producer = kafka.producer();

const connectKafka = async () => {
    await producer.connect();
    console.log("Kafka connected successfully (Redpanda)");
};

module.exports = { kafka, producer, connectKafka };