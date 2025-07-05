-- CreateTable
CREATE TABLE "active_user_token" (
    "id" TEXT NOT NULL,
    "token" INTEGER NOT NULL,
    "user_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "active_user_token_pkey" PRIMARY KEY ("id")
);
