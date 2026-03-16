/////////////////////////////////////////////////////////////
//
// pgAdmin 4 - PostgreSQL Tools
//
// Copyright (C) 2013 - 2026, The pgAdmin Development Team
// This software is released under the PostgreSQL Licence
//
//////////////////////////////////////////////////////////////

import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import PropTypes from 'prop-types';

const StyledBox = styled(Box)(({theme}) => ({
  color: theme.palette.text.primary,
  margin: '24px auto 12px',
  fontSize: '0.8rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
}));

export default function EmptyPanelMessage({text, style}) {

  return (
    <StyledBox className="rounded-lg border border-slate-300/60 bg-white/70 px-3 py-2 shadow-sm dark:border-slate-700/50 dark:bg-slate-900/40" style={style}>
      <InfoRoundedIcon className="text-sky-600 dark:text-sky-400" style={{height: '1.2rem'}}/>
      <span className="ml-1 text-slate-700 dark:text-slate-200">{text}</span>
    </StyledBox>
  );
}
EmptyPanelMessage.propTypes = {
  text: PropTypes.string,
  style: PropTypes.object,
};
