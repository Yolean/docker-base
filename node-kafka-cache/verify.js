// Offline checks of the installed kafka-cache and node-rdkafka, run at image build
const assert = require('assert');
const Kafka = require('node-rdkafka');

// kafka-cache's clients authenticate with SCRAM, optionally over TLS
['ssl', 'sasl_scram'].forEach(feature => {
  assert(Kafka.features.includes(feature), `node-rdkafka is built without ${feature}: ${Kafka.features}`);
});

const KafkaCache = require('kafka-cache');
const kafka = require('kafka-cache/lib/kafka');

const quiet = { debug() {}, info() {}, warn() {}, error() {} };
const kafkaConfig = {
  'security.protocol': 'SASL_SSL',
  'sasl.mechanisms': 'SCRAM-SHA-512',
  'sasl.username': 'ns.app',
  'sasl.password': 'build-check',
  'client.rack': 'zone-a'
};

// Captures the first consumer config instead of connecting
let consumerConfig;
kafka.checkTopicExists = (topic, config) => { consumerConfig = config; };
process.env.KAFKA_CACHE_GROUP_SUFFIX = process.env.KAFKA_CACHE_GROUP_SUFFIX || 'build-check';
KafkaCache.create({ kafkaHost: 'kafka:9095', topic: 'ns.app.001', kafkaConfig, groupIdPrefix: 'ns.app.', log: quiet });

assert.deepStrictEqual(consumerConfig, Object.assign({
  'group.id': 'ns.app.check-topic-exists',
  'metadata.broker.list': 'kafka:9095',
  'fetch.wait.max.ms': 50
}, kafkaConfig));
assert.throws(() => KafkaCache.create({ topic: 'ns.app.001', kafkaConfig: { 'group.id': 'x' }, log: quiet }), /groupIdPrefix/);

// librdkafka accepts every merged property; the client is never connected
new Kafka.KafkaConsumer(consumerConfig, {});

console.log('kafka-cache with kafkaConfig and groupIdPrefix, node-rdkafka', Kafka.librdkafkaVersion, Kafka.features.join(','));
