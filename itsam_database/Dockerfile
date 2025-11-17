#base file
FROM postgres:alpine

#setting the environmental variables
ENV POSTGRES_PASSWORD="testing_docker_postgres"
ENV POSTGRES_USER="itsam"

# copying the database schema files 
WORKDIR /Documents
COPY * .

# configuring the script to run 
RUN chmod +x restore.sh 

