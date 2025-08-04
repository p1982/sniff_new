import {
  Box,
  Card,
  List,
  ListItem,
  ListItemIcon,
  styled,
  Typography,
  CardContent,
} from '@mui/material';

interface StyledTypographyProps {
  status: string;
}

export const StyledCard = styled(Card)(({ theme }) => ({
  border: `2px solid ${theme.palette.custom.black.highEmphasis}`,
  height: '400px',
  borderRadius: '6px',
  flex: '0 0 auto',
}));

export const StyledList = styled(List)(() => ({
  display: 'flex',
  padding: '0px',
  alignItems: 'center',
}));

export const StyledListItem = styled(ListItem)(() => ({
  margin: '0px',
  padding: '0px',
  display: 'inline-block !important',
  width: 'auto',
}));

export const StyledListItemIcon = styled(ListItemIcon)(() => ({
  margin: '0px',
  padding: '0px',
  display: 'inline-block !important',
  width: 'auto',
  minWidth: '25px',
}));

export const StyledBox = styled(Box)(() => ({
  position: 'absolute',
  bottom: '-4px',
  right: '0px',
  background: '#fff',
  borderRadius: '4px',
  width: '52px',
  height: '52px',
}));

export const StyledTypography = styled(Typography)<StyledTypographyProps>(
  ({ status, theme }) => ({
    backgroundColor:
      status === 'Загубили'
        ? theme.palette.custom.additional.red
        : theme.palette.primary.main,
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    borderTopRightRadius: '6px',
    padding: '0px 12px',
    border: `2px solid ${theme.palette.custom.black.highEmphasis}`,
  }),
);

export const StyledCardContent = styled(CardContent)(() => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  height: '200px',
  padding: '0px 16px !important',
}));

export const StyledBoxWrapper = styled(CardContent)(() => ({
  padding: '0px !important',
}));
