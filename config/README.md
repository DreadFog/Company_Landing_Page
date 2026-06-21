# Configuration Files

This folder contains the configuration file for the landing page application.

## Structure

- `config.json` - Main configuration file (ignored by git)
- `config.json.example` - Example configuration file (tracked by git)

## Setup

1. Copy `config.json.example` to `config.json` if it doesn't exist
2. Edit `config.json` with your company details
3. The configuration is automatically copied to the Docker container

## Configuration Properties

### Root Properties
- **companySiren** (required, string): The SIREN number of your company for API lookup
- **siteName** (optional, string): Title displayed in the header
- **siteLogo** (optional, string): URL of the logo image
- **ownedDomains** (optional, array): List of owned websites/brands

### Owned Domains Properties
Each domain object in `ownedDomains` array:
- **name** (required, string): Name of the brand/service
- **description** (required, string): Description of the service
- **url** (required, string): URL to the website
- **address** (optional, string): Physical address
- **image** (optional, string): URL of a preview image

## Example Configuration

```json
{
  "companySiren": "123456789",
  "siteName": "My Company - Main Website",
  "siteLogo": "https://example.com/logo.png",
  "ownedDomains": [
    {
      "name": "Brand Name",
      "description": "Brand description",
      "url": "https://brand.example.com/",
      "address": "123 Street, City, Country",
      "image": "https://example.com/brand-image.png"
    }
  ]
}
```

## Docker Usage

When building with Docker, the `config.json` file is automatically copied into the container. Ensure the file exists before running:

```bash
docker-compose up --build
```

To update configuration in a running container, you can use volume mounts to load the config from the host machine.
