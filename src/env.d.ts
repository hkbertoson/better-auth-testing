export interface CloudflareBindings {
    DB: D1Database;
    KV: KVNamespace;
    R2_BUCKET: R2Bucket;
}

declare global {
    namespace NodeJS {
        interface ProcessEnv extends CloudflareBindings {
            // Additional environment variables can be added here
        }
    }
}
