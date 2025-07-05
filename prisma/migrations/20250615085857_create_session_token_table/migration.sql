-- CreateTable
CREATE TABLE "session_token" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "isValid" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "session_token_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "session_token" ADD CONSTRAINT "session_token_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
