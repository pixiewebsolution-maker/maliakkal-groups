import "server-only";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

/**
 * Private file storage. Uses DigitalOcean Spaces (any S3-compatible store) when
 * S3_BUCKET is set, otherwise the server's disk under UPLOAD_DIR. Files are
 * never public: they are served through /api/files/[id] after a permission check.
 */
type Storage = {
  put(key: string, body: Buffer, contentType: string): Promise<void>;
  get(key: string): Promise<Buffer>;
  remove(key: string): Promise<void>;
};

function diskStorage(): Storage {
  // Read at run time; the ignore comments stop the bundler from tracing the whole project.
  const root = path.resolve(/*turbopackIgnore: true*/ process.env.UPLOAD_DIR || "./storage/uploads");
  const full = (key: string) => {
    const p = path.resolve(/*turbopackIgnore: true*/ root, key);
    if (!p.startsWith(root + path.sep)) throw new Error("Invalid storage key");
    return p;
  };
  return {
    async put(key, body) {
      const p = full(key);
      await mkdir(/*turbopackIgnore: true*/ path.dirname(p), { recursive: true });
      await writeFile(/*turbopackIgnore: true*/ p, body, { flag: "wx" });
    },
    get: (key) => readFile(/*turbopackIgnore: true*/ full(key)),
    remove: (key) => rm(/*turbopackIgnore: true*/ full(key), { force: true }),
  };
}

function s3Storage(bucket: string): Storage {
  const client = new S3Client({
    region: process.env.S3_REGION || "us-east-1",
    endpoint: process.env.S3_ENDPOINT || undefined,
    forcePathStyle: false,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID ?? "",
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? "",
    },
  });
  return {
    async put(key, body, contentType) {
      await client.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: contentType, ACL: "private" }));
    },
    async get(key) {
      const res = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
      return Buffer.from(await res.Body!.transformToByteArray());
    },
    async remove(key) {
      await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
    },
  };
}

let instance: Storage | undefined;
export function storage() {
  instance ??= process.env.S3_BUCKET ? s3Storage(process.env.S3_BUCKET) : diskStorage();
  return instance;
}
