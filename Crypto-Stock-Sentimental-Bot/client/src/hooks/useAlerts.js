import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import socket from '../services/socket';
import { addAlert } from '../store/slices/alertSlice';

export const useAlerts = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    socket.on('new-alert', (alert) => {
      dispatch(addAlert(alert));
    });

    return () => {
      socket.off('new-alert');
    };
  }, [dispatch]);
};