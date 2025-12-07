-- CreateTable
CREATE TABLE "public"."AirQualityData" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "locationName" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "aqiValue" INTEGER NOT NULL,
    "dominantPollutant" TEXT NOT NULL,
    "pm25" DOUBLE PRECISION,
    "pm10" DOUBLE PRECISION,
    "o3" DOUBLE PRECISION,
    "no2" DOUBLE PRECISION,
    "co" DOUBLE PRECISION,
    "so2" DOUBLE PRECISION,
    "measurementTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AirQualityData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Forecast" (
    "id" TEXT NOT NULL,
    "locationName" TEXT NOT NULL,
    "forecastTime" TIMESTAMP(3) NOT NULL,
    "aqiPredicted" INTEGER NOT NULL,
    "dominantPollutant" TEXT NOT NULL,

    CONSTRAINT "Forecast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "preferences" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."HealthRecommendation" (
    "id" TEXT NOT NULL,
    "aqiMin" INTEGER NOT NULL,
    "aqiMax" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "targetGroup" TEXT NOT NULL,

    CONSTRAINT "HealthRecommendation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AirQualityData_userId_idx" ON "public"."AirQualityData"("userId");

-- CreateIndex
CREATE INDEX "AirQualityData_latitude_longitude_idx" ON "public"."AirQualityData"("latitude", "longitude");

-- CreateIndex
CREATE INDEX "AirQualityData_measurementTime_idx" ON "public"."AirQualityData"("measurementTime");

-- CreateIndex
CREATE INDEX "Forecast_locationName_idx" ON "public"."Forecast"("locationName");

-- CreateIndex
CREATE INDEX "Forecast_forecastTime_idx" ON "public"."Forecast"("forecastTime");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "HealthRecommendation_aqiMin_aqiMax_key" ON "public"."HealthRecommendation"("aqiMin", "aqiMax");

-- AddForeignKey
ALTER TABLE "public"."AirQualityData" ADD CONSTRAINT "AirQualityData_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
