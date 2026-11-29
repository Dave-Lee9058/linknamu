import { MongoClient } from "mongodb";

// 개발 모드의 HMR이나 서버리스 환경에서 요청마다 새 연결을 만들지 않도록
// 연결(Promise)을 전역에 한 번만 만들어 재사용합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경변수가 없습니다. .env.local(또는 Vercel 환경변수)을 확인하세요.");
  }

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      // 연결에 실패하면 캐시를 비워 다음 요청에서 다시 시도할 수 있게 함
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}
