import React from 'react';
import Link from 'next/link';
import { CardMedia, Typography, Box, Grid, Button } from '@mui/material';
import InjectionIcon from '@/assets/Icons/InjectionIcon';
import LitterTrayIcon from '@/assets/Icons/LitterTrayIcon';
import PillsIcon from '@/assets/Icons/PillsIcon';
import HeartIcon from '@/assets/Icons/HeartIcon';
import {
  StyledBox,
  StyledBoxWrapper,
  StyledCard,
  StyledCardContent,
  StyledList,
  StyledListItem,
  StyledListItemIcon,
  StyledTypography,
} from './styled';
import { formatAge } from '@/utils/formatAge';
import { AnimalSex, AnimalStatus, IAnimalImage, Location } from '../../types';

enum AnimalAttributes {
  Vaccinated = 'Vaccinated',
  LitterTrained = 'Litter trained',
  UnderTreatment = 'Under treatment',
}

const attributeIcons: Record<AnimalAttributes, JSX.Element> = {
  [AnimalAttributes.Vaccinated]: <InjectionIcon />,
  [AnimalAttributes.LitterTrained]: <LitterTrayIcon />,
  [AnimalAttributes.UnderTreatment]: <PillsIcon />,
};

interface AnimalCardProps {
  id: number;
  name: string;
  sex: AnimalSex;
  breed: string;
  color: string;
  age?: number;
  sterilized: boolean;
  diseases: string;
  status: AnimalStatus;
  locationId: number;
  phone: string;
  images: IAnimalImage[];
  attributes?: string | null;
  createdAt: string;
  location: Location;
  onToggleFavorite: (id: number) => void;
}

const AnimalCard: React.FC<AnimalCardProps> = ({
  id,
  name,
  images,
  sex,
  age,
  attributes,
  createdAt,
  location,
  status,
  onToggleFavorite,
}) => {
  const handleFavoriteClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggleFavorite(id);
  };
  return (
    <Grid item xs={12} sm={6} md={4}>
      <Link href={`/animals/${id}`} passHref>
        <StyledCard>
          <Box position="relative">
            <CardMedia
              component="img"
              height="220"
              image={images[0]?.url || '/placeholder.jpg'}
              alt={name}
            />
            <StyledBox>
              <Button
                variant="outlined"
                startIcon={<HeartIcon />}
                onClick={handleFavoriteClick}
              />
            </StyledBox>
            {(status === 'Загубили' || status === 'Шукають власників') && (
              <StyledTypography status={status}>{status}</StyledTypography>
            )}
          </Box>
          <StyledCardContent>
            <StyledBoxWrapper>
              <Typography variant="body1" component="div">
                {name}
              </Typography>
              <Grid container spacing={1} alignItems="center">
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Стать:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body2">{sex}</Typography>
                </Grid>
              </Grid>
              {age !== undefined && (
                <Grid container spacing={1} alignItems="center">
                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">
                      Вік:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">{formatAge(age)}</Typography>
                  </Grid>
                </Grid>
              )}
              {attributes && (
                <Grid container spacing={1} alignItems="center">
                  <Grid item xs={5}>
                    <Typography variant="body2" color="text.secondary">
                      Додатково:
                    </Typography>
                  </Grid>
                  <Grid item xs={7}>
                    <StyledList>
                      {attributes.split(', ').map((attribute) => {
                        const icon =
                          attributeIcons[attribute as AnimalAttributes];
                        return (
                          icon && (
                            <StyledListItem key={attribute}>
                              <StyledListItemIcon>{icon}</StyledListItemIcon>
                            </StyledListItem>
                          )
                        );
                      })}
                    </StyledList>
                  </Grid>
                </Grid>
              )}
            </StyledBoxWrapper>
            <StyledBoxWrapper>
              <Grid container spacing={1}>
                {location && (
                  <Grid item xs={4}>
                    <Typography variant="caption" color="text.secondary">
                      {location.city}
                    </Typography>
                  </Grid>
                )}
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(createdAt).toLocaleDateString()}
                  </Typography>
                </Grid>
              </Grid>
            </StyledBoxWrapper>
          </StyledCardContent>
        </StyledCard>
      </Link>
    </Grid>
  );
};

export default AnimalCard;
