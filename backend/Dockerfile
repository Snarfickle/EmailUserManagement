# Build Stage
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app

# Copy everything into the image
COPY . .

# Run Gradle to build your application (wrapper included)
RUN ./gradlew clean build -x test

# Runtime Stage
FROM eclipse-temurin:21-jre
WORKDIR /app

# Copy the built jar from the previous step
COPY --from=build /app/build/libs/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
