# === STAGE 1: Build (Sử dụng Maven để tạo JAR) ===
FROM maven:3.9.5-eclipse-temurin-21 AS build-stage
WORKDIR /app
# Copy pom.xml để cache dependencies
COPY pom.xml .
RUN mvn dependency:go-offline
# Copy source
COPY src ./src
# Build jar
RUN mvn clean package -DskipTests
# === STAGE 2: Runtime ===
FROM eclipse-temurin:21-jre-alpine AS production-stage
WORKDIR /usr/app
# Copy file jar trực tiếp (không dùng wildcard)
COPY --from=build-stage /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/usr/app/app.jar"]
