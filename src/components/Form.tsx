import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Form: React.FC = ({ }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const query = useQuery();
  const [warehouseId, setwarehouseId] = useState<string | null>(null);

  useEffect(() => {
    const id = query.get("warehouseId");
    if (id) {
      setwarehouseId(id);
      console.log("Scanned warehouseId:", id);
    }
  }, [query]);

  const [formData, setFormData] = useState({
    warehouseId: warehouseId || '',
    name: '',
    mobile: '',
    aadhar: '',
    address: '',
    gender: '',
    age: '',
    type: '',
    vendorName: '',
    reference: '',
    designation: '',
    status: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }

    if (!formData.aadhar.trim()) {
      newErrors.aadhar = 'Aadhar number is required';
    } else if (!/^\d{12}$/.test(formData.aadhar)) {
      newErrors.aadhar = 'Aadhar number must be 12 digits';
    }

    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.age.trim()) newErrors.age = 'Age is required';
    if (!formData.type) newErrors.type = 'Type is required';
    if (!formData.vendorName.trim()) newErrors.vendorName = 'Vendor name is required';
    if (!formData.reference) newErrors.reference = 'Reference is required';
    if (!formData.designation) newErrors.designation = 'Designation is required';
    if (!formData.status) newErrors.status = 'Status is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    setLoading(true);
    // Simulate API
    setTimeout(() => {
      setLoading(false);
      alert('Form submitted successfully!');
    }, 1500);
  };



  return (
    <Dialog
      open={true}
      maxWidth="lg"
      fullWidth
      scroll="paper"
      sx={{
        '& .MuiPaper-root': {
          mt: 4,
          mb: 4,
          maxHeight: '95vh',
        },
      }}
      PaperProps={{
        sx: {
          bgcolor: '#21364A',
          border: '1px solid #3A5A7A',
          borderRadius: '12px',
          minHeight: '500px',
        },
      }}
    >
      <DialogTitle sx={{
        color: '#FFFFFF',
        fontWeight: 700,
        borderBottom: '1px solid #3A5A7A',
        pb: 2,
        mb: 2,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ color: '#FFFFFF' }}>
              {'Update Warehouse Data'}
            </Typography>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ px: 3 }}>
        {errors.submit && (
          <Alert
            severity="error"
            sx={{ mb: 3, bgcolor: 'rgba(250, 97, 56, 0.1)', color: '#FA6138' }}
          >
            {errors.submit}
          </Alert>
        )}

        <Grid container spacing={3}>

          {/* Name */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              error={!!errors.name}
              helperText={errors.name}
              required
              sx={textFieldStyles}
              InputLabelProps={{
                sx: {
                  mt: .6,
                },
              }}
            />
          </Grid>

          {/* Mobile */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Mobile Number"
              type="text"
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 10 }}
              value={formData.mobile}
              onChange={(e) => {
                const onlyDigits = e.target.value.replace(/\D/g, '');
                const maxDigits = onlyDigits.slice(0, 10);
                handleChange('mobile', maxDigits);
              }}
              error={!!errors.mobile}
              helperText={errors.mobile}
              required
              sx={textFieldStyles}
              InputLabelProps={{
                sx: {
                  mt: .6,
                },
              }}
            />
          </Grid>

          {/* Aadhar */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Aadhar Number"
              type="text"
              inputProps={{
                inputMode: 'numeric',
                pattern: '[0-9]*',
                maxLength: 14,
              }}
              value={formData.aadhar
                .replace(/\D/g, '')
                .replace(/(\d{4})(?=\d)/g, '$1-')
                .replace(/-$/, '')}
              onChange={(e) => {
                const onlyDigits = e.target.value.replace(/\D/g, '');
                const maxDigits = onlyDigits.slice(0, 12);
                handleChange('aadhar', maxDigits);
              }}
              error={!!errors.aadhar}
              helperText={errors.aadhar}
              required
              sx={textFieldStyles}
            />
          </Grid>



          {/* Address */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Address"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              error={!!errors.address}
              helperText={errors.address}
              required
              sx={textFieldStyles}
            />
          </Grid>

          {/* Gender */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.gender}>
              <InputLabel sx={{ color: '#8CADCF' }}>Gender</InputLabel>
              <Select
                label="Gender"
                sx={{
                  color: '#FFFFFF',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#3A5A7A' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '& .MuiSelect-icon': {
                    color: '#FFFFFF',
                  },
                }}
              >
                <MenuItem value="MALE">
                  <Chip label="MALE" size="small" sx={{ bgcolor: '#0AD95C20', color: '#0AD95C', mr: 1 }} />
                  Male
                </MenuItem>
                <MenuItem value="FEMALE">
                  <Chip label="FEMALE" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Female
                </MenuItem>
              </Select>
              {errors.gender && (
                <Typography variant="caption" sx={{ color: '#FA6138', mt: 0.5 }}>
                  {errors.gender}
                </Typography>
              )}
            </FormControl>
          </Grid>

          {/* Age */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Age"
              type="text"
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 2 }}
              value={formData.age}
              onChange={(e) => {
                const onlyDigits = e.target.value.replace(/\D/g, '');
                const maxTwoDigits = onlyDigits.slice(0, 2);
                handleChange('age', maxTwoDigits);
              }}
              error={!!errors.age}
              helperText={errors.age}
              required
              sx={textFieldStyles}
            />
          </Grid>

          {/* Type */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.type}>
              <InputLabel sx={{ color: '#8CADCF' }}>Type</InputLabel>
              <Select
                label="Type"
                sx={{
                  color: '#FFFFFF',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#3A5A7A' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '& .MuiSelect-icon': {
                    color: '#FFFFFF',
                  },
                }}
              >
                <MenuItem value="FULL">
                  <Chip label="FULL" size="small" sx={{ bgcolor: '#0AD95C20', color: '#0AD95C', mr: 1 }} />
                  Full Time
                </MenuItem>
                <MenuItem value="PART">
                  <Chip label="PART" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Part Time
                </MenuItem>
              </Select>
              {errors.type && (
                <Typography variant="caption" sx={{ color: '#FA6138', mt: 0.5 }}>
                  {errors.type}
                </Typography>
              )}
            </FormControl>
          </Grid>


          {/* Vendor */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Vendor Name"
              value={formData.vendorName}
              onChange={(e) => handleChange('vendorName', e.target.value)}
              error={!!errors.vendorName}
              helperText={errors.vendorName}
              required
              sx={textFieldStyles}
            />
          </Grid>

          {/* Reference */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.reference}>
              <InputLabel sx={{ color: '#8CADCF' }}>Reference</InputLabel>
              <Select
                label="Reference"
                sx={{
                  color: '#FFFFFF',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#3A5A7A' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '& .MuiSelect-icon': {
                    color: '#FFFFFF',
                  },
                }}
              >
                <MenuItem value="INTERNAL">
                  <Chip label="INTERNAL" size="small" sx={{ bgcolor: '#0AD95C20', color: '#0AD95C', mr: 1 }} />
                  Internal
                </MenuItem>
                <MenuItem value="EXTERNAL">
                  <Chip label="EXTERNAL" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  External
                </MenuItem>
                <MenuItem value="WALK-IN">
                  <Chip label="WALK-IN" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Walk-in
                </MenuItem>
              </Select>
              {errors.reference && (
                <Typography variant="caption" sx={{ color: '#FA6138', mt: 0.5 }}>
                  {errors.reference}
                </Typography>
              )}
            </FormControl>
          </Grid>


          {/* Designation */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.designation}>
              <InputLabel sx={{ color: '#8CADCF' }}>Designation</InputLabel>
              <Select
                label="Designation "
                sx={{
                  color: '#FFFFFF',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#3A5A7A' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '& .MuiSelect-icon': {
                    color: '#FFFFFF',
                  },
                }}
              >
                <MenuItem value="PICKER">
                  <Chip label="PICKER" size="small" sx={{ bgcolor: '#0AD95C20', color: '#0AD95C', mr: 1 }} />
                  Picker
                </MenuItem>
                <MenuItem value="ATL">
                  <Chip label="ATL" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  ATL
                </MenuItem>
                <MenuItem value="TL">
                  <Chip label="TL" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  TL
                </MenuItem>
                <MenuItem value="CAFE">
                  <Chip label="CAFE" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Cafe
                </MenuItem>
                <MenuItem value="CC">
                  <Chip label="CC" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  CC
                </MenuItem>
                <MenuItem value="ASSOCIATE">
                  <Chip label="ASSOCIATE" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Associate
                </MenuItem>
                <MenuItem value="LAUNCH-TEAM-ASSOCIATE">
                  <Chip label="LAUNCH-TEAM-ASSOCIATE" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Launch Team Associate
                </MenuItem>
                <MenuItem value="STORE_MANAGER">
                  <Chip label="STORE_MANAGER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Store Manager
                </MenuItem>

                <MenuItem value="VENDOR_DASHBOARD_ADMIN">
                  <Chip label="VENDOR_DASHBOARD_ADMIN" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  VENDOR_DASHBOARD_ADMIN
                </MenuItem>

                <MenuItem value="CLUSTER-MANAGER">
                  <Chip label="CLUSTER-MANAGER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Cluster Manager
                </MenuItem>

                <MenuItem value="FOUNDING-TEAM">
                  <Chip label="FOUNDING-TEAM" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Founding Team
                </MenuItem>

                <MenuItem value="SOFTWARE-DEVELOPER">
                  <Chip label="SOFTWARE-DEVELOPER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Software Developer
                </MenuItem>

                <MenuItem value="TECH-LEAD">
                  <Chip label="TECH-LEAD" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Tech Lead
                </MenuItem>

                <MenuItem value="ASI">
                  <Chip label="ASI" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  ASI
                </MenuItem>

                <MenuItem value="SECURITY-GUARD">
                  <Chip label="SECURITY-GUARD" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Security Guard
                </MenuItem>

                <MenuItem value="ASSISTANT-STORE-MANAGER">
                  <Chip label="ASSISTANT-STORE-MANAGER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Assistant Store Manager
                </MenuItem>

                <MenuItem value="RIDER">
                  <Chip label="RIDER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  RIDER
                </MenuItem>

                <MenuItem value="LOADER">
                  <Chip label="LOADER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  LOADER
                </MenuItem>

                <MenuItem value="PROCESS-EXPERT">
                  <Chip label="PROCESS-EXPERT" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Process Expert
                </MenuItem>

                <MenuItem value="QUALITY-MANAGER">
                  <Chip label="QUALITY-MANAGER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Quality Manager
                </MenuItem>

                <MenuItem value="HOUSE-KEEPING">
                  <Chip label="HOUSE-KEEPING" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  House Keeping
                </MenuItem>

                <MenuItem value="RECRUITER">
                  <Chip label="RECRUITER" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  RECRUITER
                </MenuItem>

              </Select>
              {errors.designation && (
                <Typography variant="caption" sx={{ color: '#FA6138', mt: 0.5 }}>
                  {errors.designation}
                </Typography>
              )}
            </FormControl>
          </Grid>


          {/* Status */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.status}>
              <InputLabel sx={{ color: '#8CADCF' }}>Status</InputLabel>
              <Select
                label="Status"
                sx={{
                  color: '#FFFFFF',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#3A5A7A' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8CADCF' },
                  '& .MuiSelect-icon': {
                    color: '#FFFFFF',
                  },
                }}
              >
                <MenuItem value="SELECTED">
                  <Chip label="SELECTED" size="small" sx={{ bgcolor: '#0AD95C20', color: '#0AD95C', mr: 1 }} />
                  Selected
                </MenuItem>
                <MenuItem value="NON-SELECTED">
                  <Chip label="NON-SELECTED" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Non-Selected
                </MenuItem>
                <MenuItem value="HOLD">
                  <Chip label="HOLD" size="small" sx={{ bgcolor: '#8CADCF20', color: '#8CADCF', mr: 1 }} />
                  Hold
                </MenuItem>
              </Select>
              {errors.status && (
                <Typography variant="caption" sx={{ color: '#FA6138', mt: 0.5 }}>
                  {errors.status}
                </Typography>
              )}
            </FormControl>
          </Grid>

        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        {/*  
        <Button
          variant="outlined"
          sx={{
            color: '#8CADCF',
            borderColor: '#8CADCF',
            '&:hover': {
              color: '#FFFFFF',
              borderColor: '#FFFFFF',
            },
          }}
        >
          Cancel
        </Button>
        */}
        <Button
          variant="contained"
          disabled={loading}
          onClick={handleSubmit}
          sx={{
            bgcolor: '#FA6138',
            '&:hover': {
              bgcolor: '#FA6138',
            },
          }}
        >
          {loading ? <CircularProgress size={24} sx={{ color: '#FFFFFF' }} /> : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const textFieldStyles = {
  '& .MuiInputLabel-root': { color: '#8CADCF' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#8CADCF' },
  '& .MuiOutlinedInput-root': {
    color: '#FFFFFF',
    '& fieldset': { borderColor: '#3A5A7A' },
    '&:hover fieldset': { borderColor: '#8CADCF' },
    '&.Mui-focused fieldset': { borderColor: '#8CADCF' },
  },
  '& .MuiFormHelperText-root.Mui-error': { color: '#FA6138' },
};

export default Form;
