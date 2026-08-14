FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["src/SmartBusiness.Api/SmartBusiness.Api.csproj", "src/SmartBusiness.Api/"]
COPY ["src/SmartBusiness.Application/SmartBusiness.Application.csproj", "src/SmartBusiness.Application/"]
COPY ["src/SmartBusiness.Domain/SmartBusiness.Domain.csproj", "src/SmartBusiness.Domain/"]
COPY ["src/SmartBusiness.Infrastructure/SmartBusiness.Infrastructure.csproj", "src/SmartBusiness.Infrastructure/"]

RUN dotnet restore "src/SmartBusiness.Api/SmartBusiness.Api.csproj"

COPY . .
WORKDIR "/src/src/SmartBusiness.Api"
RUN dotnet build "SmartBusiness.Api.csproj" -c Release -o /app/build
RUN dotnet publish "SmartBusiness.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "SmartBusiness.Api.dll"]
